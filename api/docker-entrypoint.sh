#!/bin/sh
python3 manage.py makemigrations
python3 manage.py migrate
uwsgi --ini np_api.ini