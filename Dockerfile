# Image de base légère avec Node.js 20
FROM node:20-alpine

# Dossier de travail dans le conteneur
WORKDIR /app

# On copie d'abord les fichiers de dépendances (meilleur cache Docker)
COPY package*.json ./

# Installation des dépendances
RUN npm install --production

# On copie le reste du code de l'application
COPY . .

# Le port sur lequel l'app écoute à l'intérieur du conteneur
EXPOSE 3000

# Commande de démarrage
CMD ["node", "index.js"]