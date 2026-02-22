# OAuth and Signup Authentication Fixes

## Issues Fixed

### 1. Signup Issues
- **Problem**: Password validation was checking for minimum 6 characters, but backend requires minimum 8 characters
- **Problem**: No success feedback after registration
- **Fix**: Updated password validation to require minimum 8 characters
- **Fix**: Added success message display with auto-redirect to login page

### 2. OAuth (Google Login/Signup) Issues
- **Problem**: OAuth was not implemented - only logging to console
- **Problem**: No backend endpoints for Google OAuth
- **Fix**: Implemented full Google OAuth flow:
  - Frontend fetches Google user info using access token
  - Backend endpoints for Google login and registration
  - Automatic user creation/login based on email
  - Proper token storage and role-based navigation

## Backend Changes

### New Files Created
1. **`GoogleAuthRequest.java`** - DTO for Google OAuth requests
   - Fields: email, firstName, lastName, googleId, picture

### Modified Files
1. **`AuthService.java`** - Added two new methods:
   - `TokenResponse googleAuth(GoogleAuthRequest request)` - Login existing user via Google
   - `TokenResponse googleRegister(GoogleAuthRequest request)` - Register new user via Google

2. **`AuthServiceImpl.java`** - Implemented Google OAuth methods:
   - `googleAuth()`: Finds user by email, generates tokens
   - `googleRegister()`: Creates new user with random password (OAuth users don't need passwords), generates tokens

3. **`AuthController.java`** - Added two new endpoints:
   - `POST /auth/google` - Google OAuth login
   - `POST /auth/google/register` - Google OAuth registration

## Frontend Changes

### Modified Files

1. **`src/api/auth.js`**
   - Added `googleAuth()` method that:
     - Tries to login first via `/auth/google`
     - If user doesn't exist (404/401), registers via `/auth/google/register`
     - Returns tokens in consistent format
   - Updated `login()` to handle backend TokenResponse structure

2. **`src/pages/Login.jsx`**
   - Replaced mock Google login with full OAuth implementation
   - Fetches Google user info from Google API
   - Calls backend OAuth endpoints
   - Stores tokens and navigates based on role
   - Added loading states and error handling

3. **`src/pages/Signup.jsx`**
   - Fixed password validation (min 8 characters to match backend)
   - Added success message display
   - Implemented full Google OAuth signup flow
   - Added loading states and error handling
   - Improved user feedback with AnimatePresence animations

## OAuth Flow

### Google Signup Flow
1. User clicks "Sign up with Google"
2. Google OAuth popup opens
3. User authorizes application
4. Frontend receives Google access token
5. Frontend fetches user info from Google API (`https://www.googleapis.com/oauth2/v2/userinfo`)
6. Frontend sends user info to backend `/auth/google/register`
7. Backend creates user account and returns JWT tokens
8. Frontend stores tokens and redirects based on role

### Google Login Flow
1. User clicks "Sign in with Google"
2. Google OAuth popup opens
3. User authorizes application
4. Frontend receives Google access token
5. Frontend fetches user info from Google API
6. Frontend sends user info to backend `/auth/google`
7. Backend finds user by email and returns JWT tokens
8. If user doesn't exist, frontend automatically calls `/auth/google/register`
9. Frontend stores tokens and redirects based on role

## API Endpoints

### Google OAuth Login
```
POST /auth/google
Body: {
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "googleId": "123456789",
  "picture": "https://..."
}
Response: TokenResponse {
  "tokenType": "Bearer",
  "accessToken": "...",
  "refreshToken": "...",
  "expiresInSeconds": 3600
}
```

### Google OAuth Registration
```
POST /auth/google/register
Body: {
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "googleId": "123456789",
  "picture": "https://..."
}
Response: TokenResponse {
  "tokenType": "Bearer",
  "accessToken": "...",
  "refreshToken": "...",
  "expiresInSeconds": 3600
}
```

## Testing Checklist

### Signup
- [ ] Register with email/password (min 8 chars)
- [ ] Verify success message appears
- [ ] Verify redirect to login page
- [ ] Test with invalid data (should show errors)
- [ ] Test password validation (min 8 chars)

### OAuth
- [ ] Sign up with Google (new user)
- [ ] Sign in with Google (existing user)
- [ ] Verify tokens are stored correctly
- [ ] Verify role-based navigation works
- [ ] Test error handling (network errors, etc.)
- [ ] Verify "Remember Me" works with OAuth

## Notes

- Google OAuth users are created with random passwords (they won't use password login)
- OAuth flow automatically handles both login and registration
- Tokens are stored based on "Remember Me" preference (localStorage vs sessionStorage)
- Role is extracted from JWT token after OAuth login/signup
- Backend validates email format and required fields

## Environment Requirements

- Google OAuth Client ID must be configured in `src/main.jsx`
- Backend must be running on the configured API URL
- CORS must be properly configured in API Gateway
