FROM php:8.3-apache

# Si ton site utilise MySQL (mysqli ou PDO), décommente la ligne suivante :
# RUN docker-php-ext-install mysqli pdo pdo_mysql

# Copie tous les fichiers du projet dans le serveur Apache
COPY . /var/www/html/

# Donne les droits de lecture au serveur web
RUN chown -R www-data:www-data /var/www/html
