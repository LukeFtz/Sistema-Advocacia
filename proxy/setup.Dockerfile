FROM nginx:latest
# RUN rm /etc/nginx/conf.d/default.conf
# COPY application.conf /etc/nginx/conf.d/application.conf
COPY nginx.conf /etc/nginx/nginx.conf
COPY application_setup.conf /etc/nginx/sites-available/application_setup.conf
RUN mkdir /etc/nginx/sites-enabled
RUN ln -s /etc/nginx/sites-available/application_setup.conf /etc/nginx/sites-enabled/
CMD ["nginx", "-g", "daemon off;"]