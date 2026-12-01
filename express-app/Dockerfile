FROM node:24-alpine:3.24 AS development
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY --chown=node:node . .
USER node
CMD ["npm", "run", "dev", "--", "--host"]

#----------------------------------------#

FROM node:24-alpine:3.24 AS production
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --omit=dev
RUN apk add --no-cache dumb-init
COPY --chown=node:node . .
USER node
ENV NODE_ENV=production
ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["node", "index.js"]
