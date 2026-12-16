FROM node:24-alpine AS base
WORKDIR /app
ENV CYPRESS_INSTALL_BINARY=0
COPY package*.json ./

FROM base AS development
ENV NODE_ENV=development
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

FROM base AS production
ENV NODE_ENV=production
RUN npm ci --omit=dev
COPY src ./src
USER node
EXPOSE 3000
CMD ["npm", "start"]
