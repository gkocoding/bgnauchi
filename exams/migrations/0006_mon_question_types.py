from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('exams', '0005_duelmatch_teacherassignment_userprofile_and_more'),
    ]

    operations = [
        migrations.AddField(model_name='exam', name='year',
            field=models.PositiveIntegerField(blank=True, null=True, help_text='Година на изпита на МОН')),
        migrations.AddField(model_name='exam', name='source_url',
            field=models.URLField(blank=True, default='', max_length=500, help_text='Официален източник (mon.bg)')),
        migrations.AddField(model_name='question', name='question_type',
            field=models.CharField(choices=[('choice', 'Избираем отговор'), ('short', 'Свободен отговор')], default='choice', max_length=10)),
        migrations.AddField(model_name='question', name='number',
            field=models.CharField(blank=True, default='', max_length=10, help_text='Номер на задачата в теста на МОН, напр. 17 или 25А')),
        migrations.AddField(model_name='question', name='correct_answer',
            field=models.CharField(blank=True, default='', max_length=255, help_text='За свободен отговор: приети варианти, разделени с |')),
        migrations.AlterField(model_name='question', name='option_a', field=models.CharField(blank=True, default='', max_length=255)),
        migrations.AlterField(model_name='question', name='option_b', field=models.CharField(blank=True, default='', max_length=255)),
        migrations.AlterField(model_name='question', name='option_c', field=models.CharField(blank=True, default='', max_length=255)),
        migrations.AlterField(model_name='question', name='option_d', field=models.CharField(blank=True, default='', max_length=255)),
        migrations.AlterField(model_name='question', name='correct_option',
            field=models.CharField(blank=True, default='', max_length=1, choices=[('a', 'A'), ('b', 'B'), ('c', 'C'), ('d', 'D')])),
        migrations.AlterField(model_name='questionresponse', name='selected_option',
            field=models.CharField(blank=True, max_length=100, null=True)),
        migrations.AlterModelOptions(name='question', options={'ordering': ['id']}),
    ]
