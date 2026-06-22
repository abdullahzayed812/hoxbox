# HOXBOX API Developer Guide

## Base URL
- Production: `https://api.hoxbox.tv/v1`
- Staging:    `https://staging-api.hoxbox.tv/v1`
- Docs:       `https://api.hoxbox.tv/docs`

## Authentication Flow
1. Register or Login → receive `accessToken` + `refreshToken`
2. Include in headers: `Authorization: Bearer <accessToken>`
3. On 401, use `/auth/refresh` with `refreshToken` to get new tokens
4. On logout, call `/auth/logout`

## Example: Complete Auth Flow
```bash
# 1. Register
curl -X POST https://api.hoxbox.tv/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","username":"DramaFan","password":"SecureP@ss1","world":"classic"}'

# 2. Login
curl -X POST https://api.hoxbox.tv/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"SecureP@ss1"}'
# Response: { accessToken, refreshToken, user }

# 3. Get Profile
curl -X GET https://api.hoxbox.tv/v1/users/me \
  -H "Authorization: Bearer <accessToken>"

# 4. Get Series List
curl -X GET "https://api.hoxbox.tv/v1/series?world=classic&page=1&limit=20"

# 5. Claim Daily Reward
curl -X POST https://api.hoxbox.tv/v1/coins/daily-reward \
  -H "Authorization: Bearer <accessToken>"
```

## Error Format
All errors follow this shape:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details": {}
  },
  "requestId": "uuid"
}
```

## Error Codes
| Code | HTTP | Meaning |
|------|------|---------|
| VALIDATION_ERROR | 422 | Invalid input |
| UNAUTHORIZED     | 401 | Missing/invalid token |
| FORBIDDEN        | 403 | Insufficient permissions |
| NOT_FOUND        | 404 | Resource not found |
| EMAIL_EXISTS     | 409 | Email already registered |
| INSUFFICIENT_COINS | 402 | Not enough coins |
| ALREADY_CLAIMED  | 400 | Daily reward already claimed |
| RATE_LIMIT_EXCEEDED | 429 | Too many requests |
| INTERNAL_ERROR   | 500 | Server error |
