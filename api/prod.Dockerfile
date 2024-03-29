FROM python:3
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
WORKDIR /code
COPY  requirements.txt /code/
RUN pip install wheel
RUN pip install uwsgi
RUN pip install --root-user-action=ignore -r requirements.txt
COPY . .
RUN python manage.py collectstatic --noinput
