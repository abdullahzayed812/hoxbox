FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runtime
RUN apk add --no-cache curl dumb-init
WORKDIR /app
RUN addgroup -g 1001 -S hoxbox && adduser -S hoxbox -u 1001
USER hoxbox
COPY --from=builder --chown=hoxbox:hoxbox /app/dist ./dist
COPY --from=builder --chown=hoxbox:hoxbox /app/node_modules ./node_modules
COPY --from=builder --chown=hoxbox:hoxbox /app/openapi.yaml ./openapi.yaml
EXPOSE 4000
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/index.js"]
