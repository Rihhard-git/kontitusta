FROM node:24-alpine3.24 AS development
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY --chown=node:node . .
USER node
CMD ["npm", "run", "dev", "--", "--host"]

#----------------------------------------#

FROM node:24-alpine3.24 AS production
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --omit=dev
RUN apk add --no-cache dumb-init
RUN apk update && apk upgrade --no-cache libcrypto3 libssl3
COPY --chown=node:node . .
USER node
ENV NODE_ENV=production
ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["node", "index.js"]
