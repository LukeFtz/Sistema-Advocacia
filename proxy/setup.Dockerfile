FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
COPY application_setup.conf /etc/nginx/sites-available/application_setup.conf
COPY frontend_setup.conf /etc/nginx/sites-available/frontend_setup.conf
COPY pgadmin_setup.conf /etc/nginx/sites-available/pgadmin_setup.conf
COPY publish_setup.conf /etc/nginx/sites-available/publish_setup.conf
RUN mkdir /etc/nginx/sites-enabled
RUN ln -s /etc/nginx/sites-available/application_setup.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/frontend_setup.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/pgadmin_setup.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/publish_setup.conf /etc/nginx/sites-enabled/
CMD ["nginx", "-g", "daemon off;"]