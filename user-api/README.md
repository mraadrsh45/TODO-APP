# User API — Postman Testing Guide

## Base URL
```
http://localhost:3000
```

## Setup
1. Install dependencies: `npm install`
2. Start server: `npm start` (or `npm run dev` for auto-reload)
3. Server runs at **http://localhost:3000**

---

## Endpoints & Postman Instructions

### 1. List All Users
| Field  | Value                         |
|--------|-------------------------------|
| Method | `GET`                         |
| URL    | `http://localhost:3000/api/users` |

**Optional query filter:**  
`GET http://localhost:3000/api/users?name=alice`

**Expected response (200):**
```json
{
  "count": 3,
  "users": [
    { "id": "uuid", "name": "Alice Johnson", "email": "alice@example.com", "age": 28 },
    ...
  ]
}
```

---

### 2. Get User by ID
| Field  | Value                                  |
|--------|----------------------------------------|
| Method | `GET`                                  |
| URL    | `http://localhost:3000/api/users/:id`  |

Replace `:id` with a real UUID from the list above.

**Expected response (200):**
```json
{ "id": "uuid", "name": "Alice Johnson", "email": "alice@example.com", "age": 28 }
```

**Not found (404):**
```json
{ "error": "User with id \"...\" not found." }
```

---

### 3. Create a New User
| Field        | Value                             |
|--------------|-----------------------------------|
| Method       | `POST`                            |
| URL          | `http://localhost:3000/api/users` |
| Body type    | `raw → JSON`                      |

**Request body:**
```json
{
  "name": "David Park",
  "email": "david@example.com",
  "age": 30
}
```

**Expected response (201):**
```json
{
  "message": "User created successfully.",
  "user": { "id": "new-uuid", "name": "David Park", "email": "david@example.com", "age": 30 }
}
```

**Validation error (400):**
```json
{
  "error": "Validation failed",
  "details": ["`email` is required and must be a valid email address."]
}
```

---

### 4. Update a User
| Field        | Value                                  |
|--------------|----------------------------------------|
| Method       | `PUT`                                  |
| URL          | `http://localhost:3000/api/users/:id`  |
| Body type    | `raw → JSON`                           |

**Request body (partial update allowed):**
```json
{
  "name": "Alice Williams",
  "age": 29
}
```

**Expected response (200):**
```json
{
  "message": "User updated successfully.",
  "user": { "id": "uuid", "name": "Alice Williams", "email": "alice@example.com", "age": 29 }
}
```

---

### 5. Delete a User
| Field  | Value                                  |
|--------|----------------------------------------|
| Method | `DELETE`                               |
| URL    | `http://localhost:3000/api/users/:id`  |

**Expected response (200):**
```json
{
  "message": "User deleted successfully.",
  "user": { ... }
}
```

---

## Error Codes Summary

| Code | Meaning                          |
|------|----------------------------------|
| 200  | Success                          |
| 201  | Created                          |
| 400  | Validation failed (bad request)  |
| 404  | User not found                   |
| 409  | Email already exists (conflict)  |
| 500  | Internal server error            |

---

## Testing Tips in Postman
1. **Save the UUID** from a GET or POST response into a Postman environment variable (`userId`) to reuse in subsequent requests.
2. Set **Content-Type: application/json** header for POST and PUT requests (Postman does this automatically when you select `raw → JSON`).
3. Create a **Collection** and run all requests sequentially to test the full CRUD lifecycle.
