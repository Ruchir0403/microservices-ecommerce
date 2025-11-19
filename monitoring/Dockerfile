FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

USER node

EXPOSE 8080

CMD ["node", "health-aggregator.js"]