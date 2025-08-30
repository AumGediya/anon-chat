# Backend Integration Guide

Your React Native app is now connected to a FastAPI backend with SQLite database! Here's how to use it:

## 🚀 Quick Start

### 1. Start the Backend Server
```bash
cd backend
python start.py
```
The server will run on `http://192.168.2.73:8000`

### 2. Start Your React Native App
```bash
cd LoginApp
npx expo start
```

### 3. Test the Integration
- Navigate to the signup screen and create a new account
- Try logging in with the created account
- Check the backend database to see the saved user

## 📱 How It Works

### Signup Flow
1. User fills out the signup form (name, mobile, password, confirm password)
2. App validates the form data
3. App sends data to backend API (`POST /signup`)
4. Backend validates and saves user to SQLite database
5. App shows success message and navigates back

### Login Flow
1. User taps "Continue with Phone Number" on login screen
2. Login form appears with mobile and password fields
3. User enters credentials
4. App sends data to backend API (`POST /login`)
5. Backend validates credentials and returns JWT token
6. App shows success message and navigates to main screen

## 🔧 API Endpoints

- **Health Check**: `GET /health` - Check if backend is running
- **Signup**: `POST /signup` - Create new user account
- **Login**: `POST /login` - Authenticate user
- **User Info**: `GET /users/me` - Get current user info (requires token)

## 📊 Database

The SQLite database (`loginapp.db`) stores:
- User ID
- Name
- Mobile number (unique)
- Hashed password
- Account status
- Creation timestamp

## 🛠️ Troubleshooting

### Connection Issues
1. **Make sure backend is running**: Check `http://192.168.2.73:8000/health`
2. **Check IP address**: Your computer's IP might change. Update `services/api.js`
3. **Network connectivity**: Ensure phone and computer are on same network

### Common Errors
- **"Mobile number already registered"**: User already exists (expected for duplicate signup)
- **"Cannot connect to backend"**: Check server status and IP address
- **"Incorrect mobile number or password"**: Wrong credentials

### Getting Your IP Address
```bash
# On Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# On Windows
ipconfig
```

## 🔍 Testing

### Manual Testing
1. **Signup Test**: Create a new account through the app
2. **Login Test**: Try logging in with the created account
3. **Duplicate Test**: Try signing up with same mobile number (should fail)

### Database Verification
```bash
cd backend
sqlite3 loginapp.db "SELECT * FROM users;"
```

### API Testing
```bash
cd backend
python test_api.py
```

## 📁 File Structure

```
LoginApp/
├── services/
│   └── api.js              # API service for backend communication
├── screens/
│   ├── SignupScreen.js     # Updated with backend integration
│   ├── LoginScreen.js      # Updated with backend integration
│   └── MainScreen.js       # Main app screen
└── README_BACKEND_INTEGRATION.md

backend/
├── main.py                 # FastAPI application
├── database.py             # Database configuration
├── models.py               # User model
├── schemas.py              # Request/response validation
├── crud.py                 # Database operations
├── auth.py                 # Authentication utilities
├── config.py               # Configuration settings
├── loginapp.db             # SQLite database
└── README.md               # Backend documentation
```

## 🎯 Next Steps

1. **Add Token Storage**: Store JWT tokens securely using AsyncStorage or Expo SecureStore
2. **Add User Profile**: Create profile management features
3. **Add Real-time Features**: Implement WebSocket for real-time messaging
4. **Add Image Upload**: Allow users to upload profile pictures
5. **Add Push Notifications**: Implement notification system

## 🔐 Security Notes

- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Input validation is implemented on both frontend and backend
- CORS is configured for React Native development

## 📞 Support

If you encounter issues:
1. Check the console logs in your React Native app
2. Check the backend server logs
3. Verify database status with `sqlite3 loginapp.db "SELECT * FROM users;"`
4. Test API endpoints manually using the test script
