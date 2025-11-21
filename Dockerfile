FROM debian:trixie-slim

RUN apt update
RUN apt install -y nano curl gettext
RUN apt install -y caddy
RUN apt install -y mosquitto mosquitto-clients
RUN apt install -y nodejs
# Installation de npm seulement
RUN curl -qL https://www.npmjs.com/install.sh | sh

COPY config/mosquitto.conf /etc/mosquitto/mosquitto.conf

WORKDIR /home/www
RUN npm i mqtt three
RUN npm i tweakpane
RUN npm i stats-gl
