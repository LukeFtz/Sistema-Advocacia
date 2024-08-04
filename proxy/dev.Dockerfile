FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
COPY application_dev.conf /etc/nginx/sites-available/application_dev.conf
COPY frontend_dev.conf /etc/nginx/sites-available/frontend_dev.conf
COPY pgadmin_dev.conf /etc/nginx/sites-available/pgadmin_dev.conf
COPY publish_dev.conf /etc/nginx/sites-available/publish_dev.conf
RUN mkdir /etc/nginx/sites-enabled
RUN ln -s /etc/nginx/sites-available/application_dev.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/frontend_dev.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/pgadmin_dev.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/publish_dev.conf /etc/nginx/sites-enabled/
CMD ["nginx", "-g", "daemon off;"]