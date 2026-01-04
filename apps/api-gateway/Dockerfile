FROM node:20-alpine

WORKDIR /usr/src/app

# Sadece kök dizindeki dosyayı kopyalar (Context root olacak)
COPY package*.json ./
RUN npm install

COPY . .

# Monorepo build komutu
RUN npx nest build api-gateway

CMD ["npx", "nest", "start", "--watch", "api-gateway"]