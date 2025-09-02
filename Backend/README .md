# User Authentication API

This API provides user authentication functionality for registering new users.  

## Base URL

```
http://localhost:3000
```

---

## **Endpoints**

### 1. Register User

**URL:**  
```
POST /users/register
```

**Description:**  
Registers a new user in the system.  
- Validates user input (username, email, password).  
- Automatically hashes the password before saving to the database.  
- Generates and returns a JWT authentication token.  
- Sets the token in an HTTP-only cookie for security.  

---

### **Request**

#### **Headers**
```http
Content-Type: application/json
```

#### **Body Parameters**
| Field     | Type   | Required | Description                                      |
|-----------|--------|----------|--------------------------------------------------|
| username  | String | Yes      | The username of the user (min 3, max 30 chars). |
| email     | String | Yes      | A valid email address (must be unique).         |
| password  | String | Yes      | Minimum 8 characters, must be strong.           |

#### **Example Request**
```json
{
  "username": "johndoe",
  "email": "johndoe@example.com",
  "password": "StrongP@ssw0rd!"
}
```

---

### **Responses**

#### ✅ 201 Created
User registered successfully.
```json
{
  "message": "User created successfully",
  "success": true,
  "token": "<JWT_TOKEN>"
}
```

Cookie:  
- `token` → JWT token stored as `HttpOnly`.

---

#### ⚠️ 409 Conflict
User with the given email already exists.
```json
{
  "message": "User already exists",
  "success": false
}
```

---

#### ❌ 400 Bad Request
Validation failed (example: weak password, invalid email).
```json
{
  "message": "Internal server error",
  "success": false,
  "error": "Please provide a valid email"
}
```

---

#### ❌ 500 Internal Server Error
Unexpected error from server.
```json
{
  "message": "Internal server error",
  "success": false,
  "error": "Something went wrong"
}
```

---

## **How to Test**

1. Start the server:
   ```bash
   npm start
   ```
   Server will run on `http://localhost:3000`.

2. Send a POST request using:
   - **Postman**
   - **cURL**
   - **Frontend app**

#### Example using `cURL`:
```bash
curl -X POST http://localhost:3000/users/register    -H "Content-Type: application/json"    -d '{
     "username": "johndoe",
     "email": "johndoe@example.com",
     "password": "StrongP@ssw0rd!"
   }'
```

---

## Notes
- Password is never returned in responses.  
- All passwords are hashed with **bcrypt** before storage.  
- Authentication token is signed with **JWT** (`7 days expiry`).  
- Token is also sent as an **HttpOnly secure cookie**.  
