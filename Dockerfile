FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci --ignore-scripts

COPY . .

RUN npm run lint && \
    npm run test:unit && \
    npm run build

USER node

CMD ["node", "dist/index.js"]
