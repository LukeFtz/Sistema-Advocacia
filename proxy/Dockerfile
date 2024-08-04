FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
COPY application.conf /etc/nginx/sites-available/application.conf
COPY frontend.conf /etc/nginx/sites-available/frontend.conf
COPY pgadmin.conf /etc/nginx/sites-available/pgadmin.conf
COPY publish.conf /etc/nginx/sites-available/publish.conf
RUN mkdir /etc/nginx/sites-enabled
RUN ln -s /etc/nginx/sites-available/application.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/frontend.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/pgadmin.conf /etc/nginx/sites-enabled/
RUN ln -s /etc/nginx/sites-available/publish.conf /etc/nginx/sites-enabled/
CMD ["nginx", "-g", "daemon off;"]