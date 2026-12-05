#!/bin/bash
# Azure App Service стартира това при всеки старт: прилага новите миграции и пуска сървъра.
# Превключва в папката на проекта, за да работи независимо от работната директория на Azure.
cd "$(dirname "$0")" || exit 1
python manage.py migrate --noinput
python manage.py collectstatic --noinput
gunicorn --bind=0.0.0.0 --timeout 600 bgnauchi_backend.wsgi
