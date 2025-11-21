# Projet Ergomètre

## A quoi sert ErgoServer ?

**Ergoserver** est une infrastructure logicielle qui facilite la communication entre plusieurs types d'appareils (casque VR, modules connectés comme des raspberry Pi et Pico) au sein d'un réseau local.

Il se présente sous la forme d'un conteneur Docker (similaire à une machine virtuelle) qui pourra être exécuté sur votre ordinateur si vous disposez de l'application Docker téléchargeable [ici](https://www.docker.com/products/docker-desktop/).

## Procédure d'installation du conteneur ErgoServer

1. Téléchargez le dépôt Github du projet ErgoServerDocker (cliquez sur le bouton vert `<> Code ` puis sur `Download ZIP`) et décompressez le fichier zip sur votre machine.

2. Construction d'une image Docker qui contiendra tous les applicatifs nécessaire pour le projet. Ouvrez un terminal (ou une console sous Windows), placez-vous dans le dossier `ErgoServerDocker/` et exécutez la commande suivante :

```bash
docker build -t ergo-server .
```
> Ne pas oublier le `.` à la fin de la commande.

3. Lancement d'un conteneur (machine virtuelle) à partir de l'image **ergo-server**.  Toujours dans le dossier `ErgoServerDocker`, exécutez la commande suivante :

- Sous Linux :
```bash
$ HOSTNAME=$HOSTNAME docker compose up
```
> **Astuce** : Pour récupérer le nom de votre machine,

- Sous Linux : `echo $HOSTNAME`
- Sous Windows : `echo %COMPUTERNAME%`
- Sous macOS : `echo $HOSTNAME`

4. Ouvrez un navigateur et allez sur l'adresse suivante [https://localhost](https://localhost) si vous êtes sur la machine qui fait tourner le conteneur `erg-server`, ou "`https://<HOSTNAME>.local`" si vous êtes sur une autre machine connectée au même réseau local (remplacez `<HOSTNAME>` par le nom de la machine qui fait tourner le conteneur **ergo-server**).

5. Parcourez le dossier `apps/` pour exécuter quelques exemples d'applications Web utilisables avec le conteneur ergo-server.

## Importation des bibliothèques JavaScript (facultatif)

Les bibiothèques JavaScript utilisées dans le cadre du projet (Three.js, MQTT, etc) sont déjà disponibles dans l'image **ergo-server**, mais elles ne sont pas visibles depuis votre machine hôte.

Si vous voulez avoir une copie des bibliothèques dans l'espace de projets `www/`, exécutez la commande suivante :

```bash
$ docker cp ergo-server:/home/www/node_modules ./www
```
