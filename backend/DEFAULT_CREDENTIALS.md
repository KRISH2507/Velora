# 🔐 Velora Default Login Credentials

## Owner Account
- **Email:** `owner@velora.com`
- **Password:** `owner123`
- **Role:** OWNER
- **Permissions:** Full system access, can create manager invites

## Manager Account
- **Email:** `manager@velora.com`
- **Password:** `manager123`
- **Role:** MANAGER
- **Permissions:** Operational access to reservations, tables, and service management

---

## Login Endpoint
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "owner@velora.com",
  "password": "owner123"
}
```

## Response
```json
{
  "statusCode": 200,
  "data": {
    "user": {
      "id": "...",
      "name": "Velora Owner",
      "email": "owner@velora.com",
      "role": "OWNER",
      "createdAt": "...",
      "updatedAt": "..."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Logged in successfully"
}
```

---

## ⚠️ Security Note
**These are default development credentials. Change them in production!**

To change passwords, use the appropriate API endpoints or update directly in the database with bcrypt-hashed passwords.
