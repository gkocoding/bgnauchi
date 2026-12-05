import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('exams', '0006_mon_question_types'),
    ]

    operations = [
        migrations.CreateModel(
            name='Passage',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('key', models.CharField(max_length=20)),
                ('title', models.CharField(blank=True, default='', max_length=255)),
                ('text', models.TextField()),
                ('exam', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='passages', to='exams.exam')),
            ],
            options={'ordering': ['id']},
        ),
        migrations.AlterField(model_name='question', name='question_type',
            field=models.CharField(choices=[('choice', 'Избираем отговор'), ('short', 'Кратък свободен отговор'), ('open', 'Разширен отговор (проверява се по модел)'), ('essay', 'Есе / съчинение')], default='choice', max_length=10)),
        migrations.AddField(model_name='question', name='passage',
            field=models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name='questions', to='exams.passage')),
        migrations.AddField(model_name='question', name='model_answer',
            field=models.TextField(blank=True, default='', help_text='Примерен отговор по ключа на МОН (за разширен отговор)')),
        migrations.AddField(model_name='question', name='criteria',
            field=models.TextField(blank=True, default='', help_text='Критерии на МОН за есе/съчинение')),
        migrations.AddField(model_name='question', name='figure_svg',
            field=models.TextField(blank=True, default='', help_text='Безопасен SVG чертеж (без скриптове)')),
    ]
