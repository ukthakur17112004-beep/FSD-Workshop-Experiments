# Experiment 11: Node.js API in a container
FROM node:24-alpine

WORKDIR /app

# Copy package files first so installed layers are cached
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
