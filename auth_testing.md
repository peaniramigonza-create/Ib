# Auth Testing Playbook - IB Uniformes

## Mongo
```
mongosh
use test_database
db.users.find({role: "admin"}, {password_hash:1}).pretty()
```
- Verify bcrypt hash starts with `$2b$`
- Index on `users.email` should be unique

## API
```
curl -c /tmp/c.txt -X POST $BACKEND/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"admin@ibuniformes.com","password":"admin123"}'
curl -b /tmp/c.txt $BACKEND/api/auth/me
curl -X POST $BACKEND/api/quotes -H "Content-Type: application/json" \
  -d '{"name":"Clínica X","whatsapp":"50212345678","uniform_type":"medico","quantity":15,"needs_logo":true,"preferred_date":"2026-03-10","notes":"Tallas mixtas"}'
curl -b /tmp/c.txt $BACKEND/api/quotes
```
- Login returns user + sets `access_token` cookie
- /auth/me returns same user via cookie
- /api/quotes (POST) public works without auth
- /api/quotes (GET) requires auth (returns 401 without cookie)
