# Complete Frontend-Backend Integration Guide

## ✅ Already Integrated Components

### 1. Authentication Flow
- **Login** (`src/pages/Login.jsx`)
  - ✅ Email/Password login → `POST /auth/login`
  - ✅ Google OAuth login → `POST /auth/google`
  - ✅ Token storage (localStorage/sessionStorage)
  - ✅ Role-based navigation

- **Signup** (`src/pages/Signup.jsx`)
  - ✅ Email/Password registration → `POST /auth/register`
  - ✅ Google OAuth signup → `POST /auth/google/register`
  - ✅ Form validation and error handling

### 2. Flight Search
- **FlightResults** (`src/pages/FlightResults.jsx`)
  - ✅ Direct flight search → `POST /flights/search`
  - ✅ Connecting flights search → `POST /flights/search/connections`
  - ✅ Displays API results with fallback to static data
  - ✅ Toggle between direct and connecting flights

### 3. Booking Flow
- **StepPayment** (`src/pages/bookings/StepPayment.jsx`)
  - ✅ Create booking → `POST /booking/create`
  - ✅ Process payment → `POST /payment/process`
  - ✅ Error handling and success navigation

- **BookingSuccess** (`src/pages/bookings/BookingSuccess.jsx`)
  - ✅ Displays booking confirmation with PNR

### 4. Booking Management
- **PassengerDashboard** (`src/pages/passenger/PassengerDashboard.jsx`)
  - ✅ Cancel booking → `POST /booking/cancel`
  - ✅ Refund display
  - ⚠️ **TODO**: Fetch user's bookings from API

## ⚠️ Partially Integrated / Needs Integration

### 1. Seat Selection (`src/pages/bookings/SeatSelection.jsx`)
- **Current**: Uses static seat layout
- **Should**: Fetch seats from API → `GET /seats/{flightId}`
- **Should**: Lock seats → `POST /seats/lock`

### 2. Passenger Bookings (`src/pages/passenger/PassengerBookings.jsx`)
- **Current**: Uses static booking history
- **Should**: Fetch bookings by user → Need backend endpoint
- **Should**: Display real booking data from backend

### 3. Passenger Dashboard (`src/pages/passenger/PassengerDashboard.jsx`)
- **Current**: Uses static flight list
- **Should**: Fetch user's upcoming bookings from API
- **Already**: Cancel booking integrated ✅

### 4. Admin Bookings (`src/pages/admin/AdminBookings.jsx`)
- **Current**: Uses static booking data
- **Should**: Fetch all bookings → Need admin endpoint

## 📋 API Integration Status

| Feature | Frontend Component | Backend Endpoint | Status |
|---------|-------------------|------------------|--------|
| **Register** | Signup.jsx | `POST /auth/register` | ✅ Integrated |
| **Login** | Login.jsx | `POST /auth/login` | ✅ Integrated |
| **Google OAuth** | Login.jsx, Signup.jsx | `POST /auth/google` | ✅ Integrated |
| **Flight Search** | FlightResults.jsx | `POST /flights/search` | ✅ Integrated |
| **Connecting Flights** | FlightResults.jsx | `POST /flights/search/connections` | ✅ Integrated |
| **Create Booking** | StepPayment.jsx | `POST /booking/create` | ✅ Integrated |
| **Process Payment** | StepPayment.jsx | `POST /payment/process` | ✅ Integrated |
| **Cancel Booking** | PassengerDashboard.jsx | `POST /booking/cancel` | ✅ Integrated |
| **Get Booking by PNR** | - | `GET /booking/{pnr}` | ⚠️ Available but not used |
| **Get Seats** | SeatSelection.jsx | `GET /seats/{flightId}` | ⚠️ Not integrated |
| **Lock Seat** | SeatSelection.jsx | `POST /seats/lock` | ⚠️ Not integrated |
| **Get User Bookings** | PassengerBookings.jsx | - | ❌ Need endpoint |
| **Get All Bookings (Admin)** | AdminBookings.jsx | - | ❌ Need endpoint |

## 🔧 Integration Checklist

### Core Flows (✅ Complete)
- [x] User Registration
- [x] User Login (Email/Password)
- [x] Google OAuth Login/Signup
- [x] Flight Search (Direct)
- [x] Flight Search (Connecting)
- [x] Create Booking
- [x] Process Payment
- [x] Cancel Booking with Refund

### Enhanced Features (⚠️ Partial)
- [ ] Seat Selection from API
- [ ] Seat Locking
- [ ] View User's Bookings
- [ ] View Booking by PNR
- [ ] Admin View All Bookings

## 🚀 How to Test Integration

### 1. Start Backend Services
```bash
# Terminal 1: Eureka
cd backend && mvn -pl eureka-server spring-boot:run

# Terminal 2: API Gateway
cd backend && mvn -pl api-gateway spring-boot:run

# Terminal 3: Auth Service
cd backend && mvn -pl auth-service spring-boot:run

# Terminal 4: Flight Service
cd backend && mvn -pl flight-service spring-boot:run

# Terminal 5: Booking Service
cd backend && mvn -pl booking-service spring-boot:run
```

### 2. Start Frontend
```bash
npm run dev
```

### 3. Test Flows

#### Registration Flow
1. Go to `/signup`
2. Fill form and submit
3. ✅ Should create account and redirect to login

#### Login Flow
1. Go to `/login`
2. Enter credentials
3. ✅ Should login and redirect based on role

#### Flight Booking Flow
1. Go to `/` (Home)
2. Search for flights
3. Select a flight
4. Go through booking steps
5. Complete payment
6. ✅ Should create booking and show success

#### Cancellation Flow
1. Login as passenger
2. Go to dashboard
3. Click cancel on a booking
4. ✅ Should cancel and show refund info

## 📝 API Endpoints Reference

### Auth Service
```
POST /auth/register          - Register new user
POST /auth/login             - Login user
POST /auth/google            - Google OAuth login
POST /auth/google/register   - Google OAuth registration
POST /auth/logout            - Logout user
GET  /auth/validate          - Validate token
```

### Flight Service
```
POST /flights/search          - Search direct flights
POST /flights/search/connections - Search connecting flights
POST /flights                 - Create flight (Admin)
PUT  /flights/{id}            - Update flight (Admin)
DELETE /flights/{id}          - Delete flight (Admin)
```

### Booking Service
```
POST /booking/create          - Create booking
GET  /booking/{pnr}           - Get booking by PNR
POST /booking/cancel          - Cancel booking
POST /payment/process         - Process payment
POST /payment/refund          - Process refund
```

### Seat Service
```
GET  /seats/{flightId}        - Get seats for flight
POST /seats/lock              - Lock a seat
POST /seats/update            - Update seat availability
POST /seats/upgrade            - Upgrade seat class
```

## 🔐 Authentication Flow

1. **User logs in** → Frontend calls `POST /auth/login`
2. **Backend returns** → `{ accessToken, refreshToken }`
3. **Frontend stores** → Tokens in localStorage/sessionStorage
4. **API Client** → Automatically adds `Authorization: Bearer <token>` header
5. **API Gateway** → Validates JWT and forwards to services
6. **Services** → Receive `X-User-Id` and `X-User-Roles` headers

## 🐛 Common Issues

### Network Error
- **Cause**: Backend services not running
- **Fix**: Start all required backend services (see Quick Start)

### 401 Unauthorized
- **Cause**: Token expired or invalid
- **Fix**: Re-login, token will be refreshed automatically

### CORS Error
- **Cause**: Frontend URL not in allowed origins
- **Fix**: Check API Gateway CORS configuration

### 404 Not Found
- **Cause**: Route not configured in API Gateway
- **Fix**: Check `application.yml` route configuration

## 📚 Next Steps

1. **Integrate Seat Selection** - Fetch seats from API
2. **Add User Bookings Endpoint** - Backend endpoint to fetch user's bookings
3. **Integrate Passenger Bookings** - Display real booking data
4. **Add Admin Endpoints** - Fetch all bookings for admin
5. **Add Booking Details View** - Show full booking details by PNR
