"""Еднократно зарежда официалните тестове на МОН от exams/mon_data и трие старите примерни тестове.

Миграциите се изпълняват само веднъж, така че следващите deploy-и не пипат данните.
"""
from django.core.management import call_command
from django.db import migrations


def load(apps, schema_editor):
    if schema_editor.connection.settings_dict.get('NAME', '').startswith(('test_', 'file:memorydb')) or 'test' in __import__('sys').argv:
        return  # тестовата база започва празна
    call_command('import_mon_exams', '--replace-all', '--yes')


class Migration(migrations.Migration):
    dependencies = [('exams', '0007_passages_open_essay_figures')]
    operations = [migrations.RunPython(load, migrations.RunPython.noop)]
