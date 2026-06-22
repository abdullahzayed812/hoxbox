# ── Build stage ────────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# ── Runtime stage ──────────────────────────────────────────────────────────────
FROM node:20-alpine AS runtime
RUN apk add --no-cache curl dumb-init
WORKDIR /app

# Non-root user
RUN addgroup -g 1001 -S hoxbox && adduser -S hoxbox -u 1001
USER hoxbox

COPY --from=builder --chown=hoxbox:hoxbox /app/dist ./dist
COPY --from=builder --chown=hoxbox:hoxbox /app/node_modules ./node_modules
COPY --from=builder --chown=hoxbox:hoxbox /app/package.json ./

RUN mkdir -p logs

EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3   CMD curl -f http://localhost:5000/api/health || exit 1

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/server.js"]
