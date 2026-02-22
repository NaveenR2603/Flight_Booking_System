# Quick Start Guide - Fix Network Error

## The Problem
You're seeing: **"Network error. Please check your connection and ensure the backend is running."**

This means the frontend can't reach the backend API Gateway at `http://localhost:8080`.

## Quick Fix (3 Steps)

### Step 1: Create `.env` file (if missing)

In the project root (`D:/FSJ/FlightBooking-System-FE/`), create a file named `.env` with:

```env
VITE_API_URL=http://localhost:8080
```

**Windows PowerShell:**
```powershell
cd D:\FSJ\FlightBooking-System-FE
echo "VITE_API_URL=http://localhost:8080" > .env
```

**Windows CMD:**
```cmd
cd D:\FSJ\FlightBooking-System-FE
echo VITE_API_URL=http://localhost:8080 > .env
```

### Step 2: Start Backend Services

You need to start **at least these 3 services** for registration to work:

**Terminal 1 - Eureka Server:**
```bash
cd backend
mvn -pl eureka-server spring-boot:run
```
Wait until you see: "Started EurekaServerApplication"

**Terminal 2 - API Gateway:**
```bash
cd backend
mvn -pl api-gateway spring-boot:run
```
Wait until you see: "Started ApiGatewayApplication"

**Terminal 3 - Auth Service:**
```bash
cd backend
mvn -pl auth-service spring-boot:run
```
Wait until you see: "Started AuthServiceApplication"

### Step 3: Restart Frontend

**Stop** the current frontend (Ctrl+C), then:

```bash
npm run dev
```

**Important**: After creating/updating `.env`, you MUST restart the frontend!

## Verify Backend is Running

Open browser and go to:
- **Eureka Dashboard**: http://localhost:8761
- You should see services registered: `API-GATEWAY`, `AUTH-SERVICE`

Or test in terminal:
```bash
curl http://localhost:8080/actuator/health
```

## Still Not Working?

1. **Check if port 8080 is in use:**
   ```bash
   # Windows
   netstat -ano | findstr :8080
   ```

2. **Check browser console (F12)** for specific errors

3. **Check backend logs** - look for errors in the terminal where services are running

4. **Verify MySQL is running** (required for Auth Service):
   ```bash
   # Check MySQL
   mysql -u root -proot -e "SELECT 1"
   ```

5. **See full troubleshooting guide**: `TROUBLESHOOTING.md`

## Minimum Services for Registration

For registration/login to work, you need:
- ✅ Eureka Server (port 8761)
- ✅ API Gateway (port 8080) 
- ✅ Auth Service (port 9001)
- ✅ MySQL Database (port 3306)

Other services (Flight, Booking, Seat, Notification) are only needed for booking flights.
