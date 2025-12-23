FROM --platform=linux/arm64 node:20-slim as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM --platform=linux/arm64 node:20-slim
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.js ./server.js
COPY package*.json ./
RUN npm ci --production
EXPOSE 3000
CMD ["npm", "run", "start"]
