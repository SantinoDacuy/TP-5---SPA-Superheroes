FROM node:18-alpine

WORKDIR /app

# Copia package files
COPY package*.json ./

# Instala dependencias
RUN npm ci --prefer-offline

# Copia código
COPY . .

# Build de la aplicación Vue
RUN npm run build

# Expone el puerto
EXPOSE 5173

# Comando para ejecutar el servidor de desarrollo o preview
CMD ["npm", "run", "preview"]
