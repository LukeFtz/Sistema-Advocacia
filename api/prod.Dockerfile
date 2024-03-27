FROM python:3
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
WORKDIR /code
COPY  requirements.txt /code/
RUN pip install -r requirements.txt
COPY . .
# RUN useradd docker
# RUN usermod -aG docker docker
# RUN newgrp - docker

# COPY api /code/api
# COPY artigos /code/artigos
# COPY atuacao /code/atuacao
# COPY geral /code/geral
# COPY media /code/media
# COPY static /code/static
# COPY templates /code/templates
# COPY usuarios /code/usuarios
# COPY np_api.ini /code/np_api.ini
# COPY uwsgi_params /code/uwsgi_params
# COPY docker-entrypoint.sh /code/docker-entrypoint.sh