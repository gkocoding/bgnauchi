from django.test import TestCase
from django.contrib.auth.models import User
from django.core.cache import cache
from rest_framework.test import APITestCase

from .models import Subject, Exam, Question, StudentAttempt


class ExamApiTests(APITestCase):
    def setUp(self):
        cache.clear()  # throttling ползва кеша
        self.subject = Subject.objects.create(name="Математика")
        self.exam = Exam.objects.create(
            subject=self.subject, grade=12, title="Тест 1", exam_type="matura"
        )
        for i in range(3):
            Question.objects.create(
                exam=self.exam, text=f"Q{i}",
                option_a="1", option_b="2", option_c="3", option_d="4",
                correct_option="b",
            )
        self.user = User.objects.create_user("ivan", "ivan@example.com", "S0me-Str0ng-pass")

    # --- публичното API е само за четене ---
    def test_anonymous_cannot_modify_or_delete_exams(self):
        url = f"/api/exams/{self.exam.id}/"
        self.assertEqual(self.client.delete(url).status_code, 405)
        self.assertEqual(self.client.patch(url, {"title": "x"}, format="json").status_code, 405)
        self.assertEqual(self.client.post("/api/exams/", {"title": "x"}, format="json").status_code, 405)
        self.assertTrue(Exam.objects.filter(id=self.exam.id).exists())

    def test_even_logged_in_users_cannot_delete(self):
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.delete(f"/api/exams/{self.exam.id}/").status_code, 405)

    def test_subjects_are_read_only(self):
        self.assertEqual(self.client.get("/api/subjects/").status_code, 200)
        self.assertEqual(self.client.post("/api/subjects/", {"name": "x"}, format="json").status_code, 405)
        self.assertEqual(self.client.delete(f"/api/subjects/{self.subject.id}/").status_code, 405)

    # --- списъкът е лек, детайлът е пълен ---
    def test_list_has_question_count_and_no_questions(self):
        data = self.client.get("/api/exams/?grade=12").json()
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["question_count"], 3)
        self.assertNotIn("questions", data[0])

    def test_detail_has_questions_without_answers(self):
        data = self.client.get(f"/api/exams/{self.exam.id}/").json()
        self.assertEqual(len(data["questions"]), 3)
        self.assertNotIn("correct_option", data["questions"][0])

    def test_bad_filter_params_do_not_crash(self):
        self.assertEqual(self.client.get("/api/exams/?grade=abc").json(), [])
        self.assertEqual(self.client.get("/api/exams/?subject=abc").json(), [])

    # --- проверка на отговори ---
    def test_check_requires_login(self):
        res = self.client.post(f"/api/exams/{self.exam.id}/check/", {"answers": {}}, format="json")
        self.assertEqual(res.status_code, 401)

    def test_check_scores_and_saves_attempt(self):
        self.client.force_authenticate(self.user)
        ids = list(self.exam.questions.values_list("id", flat=True))
        answers = {str(ids[0]): "b", str(ids[1]): "b", str(ids[2]): "a"}
        res = self.client.post(f"/api/exams/{self.exam.id}/check/", {"answers": answers}, format="json")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["score"], 2)
        self.assertEqual(res.json()["total"], 3)
        self.assertEqual(StudentAttempt.objects.filter(user=self.user).count(), 1)

    def test_check_rejects_malformed_answers(self):
        self.client.force_authenticate(self.user)
        res = self.client.post(f"/api/exams/{self.exam.id}/check/", {"answers": ["a", "b"]}, format="json")
        self.assertEqual(res.status_code, 400)
        self.assertEqual(StudentAttempt.objects.count(), 0)

    def test_check_is_rate_limited(self):
        self.client.force_authenticate(self.user)
        url = f"/api/exams/{self.exam.id}/check/"
        codes = [self.client.post(url, {"answers": {}}, format="json").status_code for _ in range(61)]
        self.assertEqual(codes[:60], [200] * 60)
        self.assertEqual(codes[60], 429)


class MonImportTests(TestCase):
    """Тестове на МОН: свободни отговори и импорт на официалните файлове."""

    def test_short_answer_ignores_spaces_case_and_units_listed(self):
        from .models import Question
        q = Question(question_type="short", correct_answer="212|212 м|212 метра")
        self.assertTrue(q.check_answer("212"))
        self.assertTrue(q.check_answer(" 212 М "))
        self.assertFalse(q.check_answer("213"))
        self.assertFalse(q.check_answer(""))
        self.assertEqual(q.correct_display, "212")

    def test_choice_answer_still_uses_letter(self):
        from .models import Question
        q = Question(question_type="choice", correct_option="b")
        self.assertTrue(q.check_answer("b"))
        self.assertFalse(q.check_answer("a"))

    def test_import_loads_official_tests_and_replace_needs_yes(self):
        import json, tempfile, os
        from django.core.management import call_command
        from django.core.management.base import CommandError
        from .models import Exam
        old_subject = Subject.objects.create(name="Стар")
        Exam.objects.create(subject=old_subject, grade=7, title="Примерен тест")
        data = {"title": "НВО 7. клас Математика", "subject": "Математика", "grade": 7, "year": 2025,
                "source_url": "https://www.mon.bg/nfs/test.pdf", "questions": [
                    {"number": "1", "type": "choice", "text": "2 + 2 = ?", "options": ["3", "4", "5", "6"], "answer": "б"},
                    {"number": "20", "type": "short", "text": "5 . 3 = ?", "accepted": ["15"]}]}
        fd, path = tempfile.mkstemp(suffix=".json")
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False)
        with self.assertRaises(CommandError):
            call_command("import_mon_exams", path, "--replace-all")
        call_command("import_mon_exams", path, "--dry-run")
        self.assertEqual(Exam.objects.count(), 1)
        call_command("import_mon_exams", path, "--replace-all", "--yes")
        self.assertFalse(Exam.objects.filter(title="Примерен тест").exists())
        exam = Exam.objects.get(year=2025, grade=7)
        self.assertEqual(exam.questions.get(number="20").correct_display, "15")
        self.assertEqual(exam.questions.get(number="1").correct_option, "b")
        os.remove(path)

    def test_import_rejects_non_mon_source_and_grade_4(self):
        import json, tempfile, os
        from django.core.management import call_command
        from django.core.management.base import CommandError
        for bad in ({"source_url": "https://example.com/x.pdf", "grade": 7}, {"source_url": "https://www.mon.bg/x.pdf", "grade": 4}):
            data = {"title": "x", "subject": "Математика", "year": 2025, "questions": [], **bad}
            fd, path = tempfile.mkstemp(suffix=".json")
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                json.dump(data, f)
            with self.assertRaises(CommandError):
                call_command("import_mon_exams", path)
            os.remove(path)


class MonFormatTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="uchenik", password="Parola-123456")
        subject = Subject.objects.create(name="БЕЛ")
        self.exam = Exam.objects.create(subject=subject, grade=7, title="НВО 7 БЕЛ")
        self.choice = Question.objects.create(exam=self.exam, question_type="choice", text="?",
                                              option_a="x", option_b="y", option_c="z", correct_option="c", points=2)
        self.essay = Question.objects.create(exam=self.exam, question_type="essay", text="Напиши есе",
                                             criteria="• теза", points=30)

    def test_essay_is_not_auto_scored_and_choice_is(self):
        self.client.force_authenticate(self.user)
        res = self.client.post(f"/api/exams/{self.exam.id}/check/",
                               {"answers": {str(self.choice.id): "c", str(self.essay.id): "дълъг текст"}}, format="json")
        data = res.json()
        self.assertEqual(data["score"], 1)
        self.assertEqual(data["total"], 1)
        self.assertEqual(data["max_points"], 2)
        self.assertIsNone(data["is_correct"][str(self.essay.id)])
        self.assertEqual(data["correct_answers"][str(self.essay.id)], "• теза")

    def test_unsafe_svg_is_rejected(self):
        from django.core.management.base import CommandError
        from .management.commands.import_mon_exams import safe_svg
        safe_svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><line x1="0" y1="0" x2="5" y2="5" stroke="#000"/></svg>', "t")
        for bad in ('<svg><script>alert(1)</script></svg>', '<svg onload="x()"></svg>',
                    '<svg><a href="https://x">a</a></svg>', '<svg><image href="x.png"/></svg>'):
            with self.assertRaises(CommandError):
                safe_svg(bad, "t")
