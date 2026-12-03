FROM node:22-alpine AS base

ENV NODE_ENV production

WORKDIR /app

COPY package*.json ./

RUN npm ci

RUN apk add --no-cache su-exec

COPY . .

# RUN chmod +x docker-entrypoint.sh

EXPOSE 8000

# ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["node", "src/index.js"]