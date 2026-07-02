# ===== Etapa 1: build del frontend con Node =====
FROM node:20-alpine AS build
WORKDIR /app

# Instala dependencias usando la cache de capas
COPY package*.json ./
RUN npm install

# Copia el codigo y genera el build de produccion (carpeta dist/)
COPY . .
RUN npm run build

# ===== Etapa 2: servir los archivos estaticos con Nginx =====
FROM nginx:alpine
# Configuracion para SPA (todas las rutas caen en index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
