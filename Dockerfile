FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run lint

RUN npm run test:unit

RUN npm run build

USER node

CMD ["node", "dist/index.js"]
