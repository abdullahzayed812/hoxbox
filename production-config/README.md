# HOXBOX Production Configuration

## Pre-Deployment Checklist
- [ ] All `.env` files configured (copy from `.env.example`)
- [ ] SSL certificates obtained and placed in `deployment/nginx/ssl/`
- [ ] Keystore generated for Android signing
- [ ] Apple Developer certificates configured for iOS
- [ ] Database migrations run: `pnpm --filter @workspace/backend run migrate`
- [ ] DNS records pointed to servers
- [ ] Firewall rules configured (only 80/443 public-facing)
- [ ] Monitoring alerts configured in Grafana
- [ ] Sentry DSN configured for error tracking
- [ ] CDN configured for media assets

## Environment Files
| File | Service |
|------|---------|
| `deployment/.env.backend` | Backend service |
| `deployment/.env.api`     | API gateway |
| `dashboard/.env.production` | Dashboard build |
| `android-app/.env`        | Android app |

## Scaling
- Backend: horizontal via docker-compose scale or Kubernetes
- Database: read replicas via pg pooler (PgBouncer)
- Cache: Redis Cluster for high availability
- CDN: CloudFront or Cloudflare for static assets & videos
