# HOXBOX Security Checklist

## Authentication
- [x] JWT with short expiry (7d access, 30d refresh)
- [x] Bcrypt password hashing (rounds: 12)
- [x] Rate limiting on auth endpoints (10 req/15min)
- [x] Account lockout after failed attempts
- [ ] MFA support (planned v2)

## API Security
- [x] Helmet.js security headers
- [x] CORS whitelist configured
- [x] Request ID tracking
- [x] Input validation (Zod schemas)
- [x] SQL injection prevention (ORM + parameterized queries)
- [x] Global rate limiting (200 req/15min)
- [x] Request body size limits (10MB)

## Infrastructure
- [x] Non-root Docker user
- [x] HTTPS enforced (TLS 1.2+)
- [x] HSTS header configured
- [x] Database connection pooling
- [x] Secrets in environment variables only
- [ ] Vault integration (planned)
- [x] Security updates: automated dependabot

## Mobile
- [x] Certificate pinning (Android NetworkSecurityConfig)
- [x] ProGuard/R8 code obfuscation (Android)
- [x] App Transport Security (iOS)
- [x] Keychain/MMKV secure storage
- [x] No sensitive data in logs

## Monitoring
- [x] Error tracking (Sentry)
- [x] Metrics (Prometheus + Grafana)
- [x] Log aggregation (Winston + file rotation)
- [x] Health check endpoints
- [x] Alerting on error rate spike
