FROM node:20-alpine

RUN apk add --no-cache python3 make g++
WORKDIR /usr/src/app

# Sadece kök dizindeki dosyayı kopyalar (Context root olacak)
COPY package*.json ./
RUN npm install

COPY . .

# Monorepo build komutu
RUN npx nest build auth-service

CMD ["npx", "nest", "start", "--watch", "auth-service"]