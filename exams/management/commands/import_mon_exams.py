"""Зарежда официални тестове на МОН от JSON файлове в exams/mon_data.

Употреба:
    python manage.py dumpdata exams auth.user --indent 2 > backup_before_mon.json
    python manage.py import_mon_exams --dry-run
    python manage.py import_mon_exams
    python manage.py import_mon_exams --replace-all --yes   # трие всички тестове извън МОН

Всичко се изпълнява в една транзакция: при грешка базата остава непроменена.
"""
import json
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

import xml.etree.ElementTree as ET

from exams.models import Exam, Passage, Question, Subject

DATA_DIR = Path(__file__).resolve().parent.parent.parent / 'mon_data'
LETTERS = {'а': 'a', 'б': 'b', 'в': 'c', 'г': 'd', 'a': 'a', 'b': 'b', 'c': 'c', 'd': 'd'}


SVG_TAGS = {'svg', 'g', 'line', 'polyline', 'polygon', 'path', 'circle', 'ellipse', 'rect', 'text', 'tspan',
            'defs', 'marker', 'title'}
SVG_ATTRS = {'viewBox', 'width', 'height', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'd',
             'points', 'fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin',
             'font-size', 'font-family', 'font-style', 'font-weight', 'text-anchor', 'dominant-baseline',
             'transform', 'id', 'marker-end', 'marker-start', 'markerWidth', 'markerHeight', 'refX', 'refY',
             'orient', 'opacity', 'fill-opacity', 'xmlns', 'dx', 'dy', 'role', 'aria-label'}


def safe_svg(svg, where):
    """Пропуска само прости чертежи: без скриптове, събития, връзки и външни ресурси."""
    if not svg:
        return ''
    if len(svg) > 8000:
        raise CommandError(f'{where}: чертежът е твърде голям')
    try:
        root = ET.fromstring(svg)
    except ET.ParseError as exc:
        raise CommandError(f'{where}: невалиден SVG ({exc})')
    for el in root.iter():
        tag = el.tag.split('}')[-1]
        if tag not in SVG_TAGS:
            raise CommandError(f'{where}: забранен SVG елемент <{tag}>')
        for attr, value in el.attrib.items():
            name = attr.split('}')[-1]
            if name not in SVG_ATTRS or 'url(' in value.lower() and not value.startswith('url(#'):
                raise CommandError(f'{where}: забранен SVG атрибут {name}')
    return svg


def validate_question(q, where):
    qtype = q.get('type', 'choice')
    if qtype not in ('choice', 'short', 'open', 'essay'):
        raise CommandError(f'{where}: непознат тип {qtype!r}')
    if not str(q.get('text', '')).strip():
        raise CommandError(f'{where}: липсва текст')
    if qtype == 'choice':
        options = q.get('options') or []
        if not 2 <= len(options) <= 4:
            raise CommandError(f'{where}: трябват 2–4 отговора')
        letter = LETTERS.get(str(q.get('answer', '')).strip().lower())
        if not letter or 'abcd'.index(letter) >= len(options):
            raise CommandError(f'{where}: невалиден верен отговор {q.get("answer")!r}')
        if any(len(o) > 255 for o in options):
            raise CommandError(f'{where}: отговор над 255 символа')
    elif qtype == 'open':
        if not str(q.get('model_answer', '')).strip():
            raise CommandError(f'{where}: липсва примерен отговор')
    elif qtype == 'essay':
        if not q.get('criteria'):
            raise CommandError(f'{where}: липсват критерии')
    else:
        accepted = q.get('accepted') or []
        if not accepted or len('|'.join(accepted)) > 255:
            raise CommandError(f'{where}: липсват или са твърде дълги приетите отговори')


class Command(BaseCommand):
    help = 'Зарежда официалните тестове на МОН от exams/mon_data/*.json'

    def add_arguments(self, parser):
        parser.add_argument('files', nargs='*', help='JSON файлове (по подразбиране всички в mon_data)')
        parser.add_argument('--dry-run', action='store_true', help='Само проверка, без запис')
        parser.add_argument('--replace-all', action='store_true',
                            help='Изтрива всички тестове, които не са от този импорт (и опитите по тях)')
        parser.add_argument('--yes', action='store_true', help='Потвърждава --replace-all')

    def handle(self, *args, **opts):
        files = [Path(f) for f in opts['files']] or sorted(DATA_DIR.glob('*.json'))
        if not files:
            raise CommandError(f'Няма JSON файлове в {DATA_DIR}')
        if opts['replace_all'] and not opts['yes']:
            raise CommandError('--replace-all трие данни. Добави --yes, след като си направил резервно копие.')

        exams = []
        for path in files:
            data = json.loads(path.read_text(encoding='utf-8'))
            for key in ('title', 'subject', 'grade', 'year', 'source_url', 'questions'):
                if key not in data:
                    raise CommandError(f'{path.name}: липсва {key}')
            if not str(data['source_url']).startswith('https://www.mon.bg/'):
                raise CommandError(f'{path.name}: източникът трябва да е mon.bg')
            if data['grade'] not in (7, 10, 12):
                raise CommandError(f'{path.name}: поддържат се само 7., 10. и 12. клас')
            for i, q in enumerate(data['questions'], 1):
                validate_question(q, f'{path.name} задача {q.get("number", i)}')
                safe_svg(q.get('figure_svg', ''), f'{path.name} задача {q.get("number", i)}')
            exams.append(data)

        with transaction.atomic():
            kept_ids = []
            for data in exams:
                subject, _ = Subject.objects.get_or_create(name=data['subject'])
                exam, created = Exam.objects.update_or_create(
                    source_url=data['source_url'],
                    defaults=dict(subject=subject, grade=data['grade'], title=data['title'],
                                  exam_type=data.get('exam_type', 'nvo'), year=data['year'],
                                  duration_minutes=data.get('duration_minutes') or 60),
                )
                exam.questions.all().delete()
                exam.passages.all().delete()
                passages = {
                    key: Passage.objects.create(exam=exam, key=key, title=p.get('title', ''), text=p['text'])
                    for key, p in (data.get('passages') or {}).items()
                }
                for q in data['questions']:
                    if q.get('passage') and q['passage'] not in passages:
                        raise CommandError(f"{data['title']} задача {q.get('number')}: липсва текст {q['passage']}")
                    criteria = q.get('criteria', '')
                    if isinstance(criteria, list):
                        criteria = '\n'.join(f'• {c}' for c in criteria)
                    opts_list = (q.get('options') or []) + [''] * 4
                    Question.objects.create(
                        exam=exam,
                        number=str(q.get('number', '')),
                        question_type=q.get('type', 'choice'),
                        text=q['text'],
                        option_a=opts_list[0], option_b=opts_list[1],
                        option_c=opts_list[2], option_d=opts_list[3],
                        correct_option=LETTERS.get(str(q.get('answer', '')).strip().lower(), ''),
                        correct_answer='|'.join(q.get('accepted') or []),
                        topic=q.get('topic', 'Общи задачи'),
                        points=float(q.get('points', 1)),
                        explanation=q.get('explanation', ''),
                        passage=passages.get(q.get('passage')),
                        model_answer=q.get('model_answer', ''),
                        criteria=criteria,
                        figure_svg=safe_svg(q.get('figure_svg', ''), f"{data['title']} задача {q.get('number')}"),
                    )
                kept_ids.append(exam.id)
                self.stdout.write(f"{'+' if created else '~'} {exam.title}: {len(data['questions'])} задачи")

            if opts['replace_all']:
                old = Exam.objects.exclude(id__in=kept_ids)
                self.stdout.write(f'Изтриване на {old.count()} стари теста')
                old.delete()

            if opts['dry_run']:
                transaction.set_rollback(True)
                self.stdout.write(self.style.WARNING('Пробно пускане — нищо не е записано.'))
            else:
                self.stdout.write(self.style.SUCCESS('Готово.'))
