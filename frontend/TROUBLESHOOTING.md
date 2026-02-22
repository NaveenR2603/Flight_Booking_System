# Troubleshooting Guide - Network Error

## Problem: "Network error. Please check your connection and ensure the backend is running."

This error means the frontend cannot connect to the backend API Gateway.

## Quick Checklist

### 1. Check if `.env` file exists
```bash
# In project root, check if .env exists
ls -la .env
# or on Windows
dir .env
```

If `.env` doesn't exist, create it:
```bash
# Copy from example
cp .env.example .env
# or create manually
echo "VITE_API_URL=http://localhost:8080" > .env
```

### 2. Verify Backend Services are Running

The backend requires **7 services** to be running in order:

#### Required Services:
1. **Eureka Server** (port 8761) - Service discovery
2. **API Gateway** (port 8080) - Entry point for all requests
3. **Auth Service** (port 9001) - Handles registration/login
4. **Flight Service** (port 9002) - Flight data
5. **Booking Service** (port 9003) - Bookings
6. **Seat Service** (port 9004) - Seat management
7. **Notification Service** (port 9005) - Notifications

#### Check if services are running:
```bash
# Check Eureka Dashboard
curl http://localhost:8761
# Or open in browser: http://localhost:8761

# Check API Gateway
curl http://localhost:8080/actuator/health
# Or test: curl http://localhost:8080/auth/validate?token=test
```

### 3. Start Backend Services (if not running)

```bash
cd backend

# Terminal 1: Eureka Server
mvn -pl eureka-server spring-boot:run

# Terminal 2: API Gateway (wait for Eureka to start)
mvn -pl api-gateway spring-boot:run

# Terminal 3: Auth Service
mvn -pl auth-service spring-boot:run

# Terminal 4: Flight Service
mvn -pl flight-service spring-boot:run

# Terminal 5: Booking Service
mvn -pl booking-service spring-boot:run

# Terminal 6: Seat Service
mvn -pl seat-service spring-boot:run

# Terminal 7: Notification Service
mvn -pl notification-service spring-boot:run
```

**Important**: Start services in order! Eureka must be first, then Gateway, then others.

### 4. Check Database Connections

#### MySQL (for Auth Service)
```bash
# Check if MySQL is running
mysql -u root -proot -e "SHOW DATABASES;"

# If not running, start it:
# Docker:
docker run -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD=root mysql:8

# Or use your local MySQL installation
```

#### MongoDB (for other services)
```bash
# Check if MongoDB is running
mongosh --eval "db.adminCommand('ping')"

# If not running, start it:
# Docker:
docker run -d -p 27017:27017 mongo:7

# Or use your local MongoDB installation
```

### 5. Verify Frontend Configuration

Check `src/api/client.js`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
```

Check `.env` file:
```env
VITE_API_URL=http://localhost:8080
```

**Important**: After changing `.env`, restart the frontend dev server!

### 6. Test Backend Connection Manually

```bash
# Test API Gateway health
curl http://localhost:8080/actuator/health

# Test Auth Service registration endpoint
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### 7. Check Browser Console

Open browser DevTools (F12) and check:
- **Console tab**: Look for CORS errors or network errors
- **Network tab**: 
  - Check if request to `http://localhost:8080/auth/register` is being made
  - Check the status code (should be 200 or 201, not ERR_CONNECTION_REFUSED)
  - Check if request is being blocked (CORS error)

### 8. Common Issues and Solutions

#### Issue: CORS Error
**Symptom**: Browser console shows CORS policy error
**Solution**: 
- Ensure API Gateway CORS is configured (already done in `application.yml`)
- Check that frontend URL matches allowed origins: `http://localhost:5173`

#### Issue: Connection Refused
**Symptom**: `ERR_CONNECTION_REFUSED` in browser
**Solution**: 
- Backend services are not running
- API Gateway (port 8080) is not accessible
- Firewall blocking port 8080

#### Issue: 404 Not Found
**Symptom**: Request reaches backend but returns 404
**Solution**: 
- Check route configuration in API Gateway
- Verify service is registered in Eureka
- Check service logs for errors

#### Issue: 500 Internal Server Error
**Symptom**: Backend returns 500 error
**Solution**: 
- Check backend logs for exceptions
- Verify database connections
- Check if all required services are running

### 9. Verify Service Registration

Check Eureka Dashboard: `http://localhost:8761`

You should see all services registered:
- `API-GATEWAY`
- `AUTH-SERVICE`
- `FLIGHT-SERVICE`
- `BOOKING-SERVICE`
- `SEAT-SERVICE`
- `NOTIFICATION-SERVICE`

### 10. Quick Test Script

Create `test-backend.sh`:
```bash
#!/bin/bash

echo "Testing backend services..."

echo "1. Testing Eureka..."
curl -s http://localhost:8761 > /dev/null && echo "✓ Eureka running" || echo "✗ Eureka not running"

echo "2. Testing API Gateway..."
curl -s http://localhost:8080/actuator/health > /dev/null && echo "✓ Gateway running" || echo "✗ Gateway not running"

echo "3. Testing Auth Service registration..."
curl -s -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123","firstName":"Test","lastName":"User"}' \
  | grep -q "already registered\|created" && echo "✓ Auth Service responding" || echo "✗ Auth Service not responding"

echo "Done!"
```

## Step-by-Step Debugging

1. **Check `.env` file exists** → Create if missing
2. **Restart frontend** → `npm run dev` (after creating/updating .env)
3. **Check Eureka** → `http://localhost:8761`
4. **Check API Gateway** → `curl http://localhost:8080/actuator/health`
5. **Check browser console** → Look for specific error messages
6. **Check backend logs** → Look for startup errors or connection issues

## Still Not Working?

1. **Check firewall**: Ensure ports 8080, 8761, 9001-9005 are not blocked
2. **Check antivirus**: Some antivirus software blocks localhost connections
3. **Try different port**: Change API Gateway port if 8080 is in use
4. **Check Java version**: Ensure Java 17+ is installed
5. **Check Maven**: Ensure Maven is installed and in PATH

## Need More Help?

Check the logs:
- **Frontend**: Browser console (F12)
- **Backend**: Terminal where services are running
- **Eureka**: `http://localhost:8761` dashboard
