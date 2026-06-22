# HOXBOX API Gateway

Versioned, documented, rate-limited API gateway for the HOXBOX platform.

## Endpoints
| Path | Description |
|------|-------------|
| `GET  /health`    | Health check |
| `GET  /docs`      | Swagger UI documentation |
| `*    /v1/**`     | Proxied to backend service |

## Rate Limits
| Endpoint Group | Limit |
|----------------|-------|
| Global         | 200 req / 15 min |
| `/v1/auth/*`   | 10 req / 15 min  |

## Development
```bash
cp .env.example .env
pnpm install
pnpm dev
# Docs: http://localhost:4000/docs
```
