#!/bin/bash
# Azure App Service стартира това при всеки старт: прилага новите миграции и пуска сървъра.
python manage.py migrate --noinput
python manage.py collectstatic --noinput
gunicorn --bind=0.0.0.0 --timeout 600 bgnauchi_backend.wsgi
