FROM node:22

WORKDIR /app

COPY . .

RUN npm install

CMD ["node", "consumers/inventory/consumer.js"]