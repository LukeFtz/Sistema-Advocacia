#!/bin/sh
python3 manage.py collectstatic --noinput
python3 manage.py makemigrations
python3 manage.py migrate
python3 manage.py makemigrations atuacao
python3 manage.py migrate atuacao
python3 manage.py makemigrations artigos
python3 manage.py migrate artigos
python3 manage.py makemigrations geral
python3 manage.py migrate geral
cp seeds/imgs/direito_criminal.svg /media
cp seeds/imgs/logo.jpg /media
python3 manage.py loaddata seeds/initial_data.json
uwsgi --ini np_api.ini --uid root --thunder-lock -s /tmp/uwsgi/api.sock