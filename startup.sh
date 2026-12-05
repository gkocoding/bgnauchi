#!/bin/bash
# Azure App Service стартира това при всеки старт.
# Сървърът тръгва веднага, а миграциите (първия път зареждат тестовете на МОН) вървят отстрани,
# за да не изтече времето за старт на Azure (около 230 секунди).
cd "$(dirname "$0")" || exit 1
python manage.py collectstatic --noinput
mkdir -p /home/LogFiles
nohup python manage.py migrate --noinput > /home/LogFiles/bgnauchi-migrate.log 2>&1 &
exec gunicorn --bind=0.0.0.0 --timeout 600 bgnauchi_backend.wsgi
