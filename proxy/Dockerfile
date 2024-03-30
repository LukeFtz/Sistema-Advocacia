FROM nginx:latest
# RUN rm /etc/nginx/conf.d/default.conf
# COPY application.conf /etc/nginx/conf.d/application.conf
ENV SITE_HOST=nascimentopeixotoadv.com.br
ENV API_HOST=admin.nascimentopeixotoadv.com.br
COPY nginx.conf /etc/nginx/nginx.conf
COPY application.conf /etc/nginx/sites-available/application.conf
RUN mkdir /etc/nginx/sites-enabled
RUN ln -s /etc/nginx/sites-available/application.conf /etc/nginx/sites-enabled/
CMD ["nginx", "-g", "daemon off;"]