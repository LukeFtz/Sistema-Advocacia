FROM certbot/certbot:latest
WORKDIR /config
ENTRYPOINT [ "certonly" , "--webroot", "-w /var/www/certbot", "--force-renewal","--email nascimentopeixotoadvogados@gmail.com",'-d admin.nascimentopeixotoadv.com.br', "--agree-tos"]     
COPY . .