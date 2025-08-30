# LoginApp Backend API

A FastAPI backend for the LoginApp with user authentication and signup functionality.

## Features

- ✅ User registration with validation
- ✅ Secure password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Mobile number validation
- ✅ CORS support for React Native
- ✅ SQLite/PostgreSQL database support
- ✅ Comprehensive error handling
- ✅ API documentation with Swagger UI

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Environment Setup

Copy the environment example file and configure it:

```bash
cp env.example .env
```

Edit `.env` file with your configuration:

```env
# Database Configuration
DATABASE_URL=sqlite:///./loginapp.db

# Security
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Server Configuration
HOST=0.0.0.0
PORT=8000
DEBUG=True
```

### 3. Run the Server

```bash
python main.py
```

Or using uvicorn directly:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 4. Access API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication

#### POST `/signup`
Create a new user account

**Request Body:**
```json
{
  "name": "John Doe",
  "mobile": "1234567890",
  "password": "password123",
  "confirm_password": "password123"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "mobile": "1234567890",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### POST `/login`
Authenticate user and get access token

**Request Body:**
```json
{
  "mobile": "1234567890",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer"
}
```

#### GET `/users/me`
Get current user information (requires authentication)

**Headers:**
```
Authorization: Bearer <access_token>
```

### Utility

#### GET `/`
Root endpoint with API information

#### GET `/health`
Health check endpoint

## Database

The application uses SQLAlchemy ORM and supports both SQLite (default) and PostgreSQL.

### SQLite (Default)
- No additional setup required
- Database file: `loginapp.db`

### PostgreSQL
1. Install PostgreSQL
2. Create a database
3. Update `DATABASE_URL` in `.env`:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/loginapp_db
   ```

## Security Features

- **Password Hashing**: Uses bcrypt for secure password storage
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Comprehensive validation for all inputs
- **CORS**: Configured for React Native development
- **Error Handling**: Proper HTTP status codes and error messages

## Validation Rules

### User Registration
- **Name**: Minimum 2 characters, cannot be empty
- **Mobile**: 10-15 digits, must be unique
- **Password**: Minimum 6 characters
- **Confirm Password**: Must match password

### Authentication
- **Mobile**: Must exist in database
- **Password**: Must match stored hash

## Error Handling

The API returns appropriate HTTP status codes:

- `200`: Success
- `201`: Created (signup)
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid credentials)
- `500`: Internal Server Error

## Development

### Project Structure
```
backend/
├── main.py          # FastAPI application
├── config.py        # Configuration settings
├── database.py      # Database configuration
├── models.py        # SQLAlchemy models
├── schemas.py       # Pydantic schemas
├── crud.py          # Database operations
├── auth.py          # Authentication utilities
├── requirements.txt # Python dependencies
├── env.example      # Environment variables template
└── README.md        # This file
```

### Adding New Features

1. **New Models**: Add to `models.py`
2. **New Schemas**: Add to `schemas.py`
3. **New CRUD Operations**: Add to `crud.py`
4. **New Endpoints**: Add to `main.py`

## Testing

Test the API endpoints using the interactive documentation at `/docs` or with tools like:

- **Postman**
- **curl**
- **Thunder Client** (VS Code extension)

### Example curl commands

```bash
# Signup
curl -X POST "http://localhost:8000/signup" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","mobile":"1234567890","password":"password123","confirm_password":"password123"}'

# Login
curl -X POST "http://localhost:8000/login" \
  -H "Content-Type: application/json" \
  -d '{"mobile":"1234567890","password":"password123"}'

# Get user info (with token)
curl -X GET "http://localhost:8000/users/me" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Production Deployment

For production deployment:

1. **Change SECRET_KEY**: Use a strong, random secret key
2. **Use PostgreSQL**: For better performance and reliability
3. **Set DEBUG=False**: Disable debug mode
4. **Configure CORS**: Update allowed origins
5. **Use HTTPS**: Configure SSL/TLS
6. **Environment Variables**: Use proper environment management

## License

This project is part of the LoginApp and follows the same license terms.
