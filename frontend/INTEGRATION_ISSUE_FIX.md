# Integration Issue Fix - Complete Guide

## 🔴 The Problem

**Error Message**: "Cannot connect to backend at http://localhost:8080"

**Root Cause**: Backend microservices are not running or not accessible.

---

## ✅ The Solution

### Quick Answer
**You need to start the backend microservices before the frontend can connect.**

The frontend is **already correctly configured** - the issue is that the backend services need to be running.

---

## 📋 Step-by-Step Fix

### Step 1: Verify Prerequisites ✅

Check if you have:
- ✅ Java 17+ installed
- ✅ Maven installed  
- ✅ MySQL running (port 3306)
- ✅ MongoDB running (port 27017)

### Step 2: Start Backend Services 🚀

**Open 3-5 separate terminal windows** and run these commands **in order**:

#### Terminal 1: Eureka Server (MUST START FIRST)
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl eureka-server spring-boot:run
```
**Wait for**: "Started EurekaServerApplication"

#### Terminal 2: API Gateway (MUST START SECOND)
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl api-gateway spring-boot:run
```
**Wait for**: "Started ApiGatewayApplication"

#### Terminal 3: Auth Service (Required for registration/login)
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl auth-service spring-boot:run
```
**Wait for**: "Started AuthServiceApplication"

#### Terminal 4: Flight Service (Required for flight search)
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl flight-service spring-boot:run
```

#### Terminal 5: Booking Service (Required for booking)
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl booking-service spring-boot:run
```

### Step 3: Verify Services Are Running ✅

1. **Open Eureka Dashboard**: http://localhost:8761
   - You should see services registered: `API-GATEWAY`, `AUTH-SERVICE`, etc.

2. **Test API Gateway**:
   ```bash
   curl http://localhost:8080/actuator/health
   ```

3. **Run Verification Script** (Windows PowerShell):
   ```powershell
   .\verify-backend.ps1
   ```

### Step 4: Restart Frontend 🔄

**Important**: After starting backend services:

1. Stop frontend (Ctrl+C)
2. Restart frontend:
   ```bash
   npm run dev
   ```

3. Try registration/login again
4. Error should be gone! ✅

---

## 🔍 Verification Checklist

- [ ] Eureka Server running (port 8761)
- [ ] API Gateway running (port 8080)
- [ ] Auth Service running (port 9001)
- [ ] Services visible in Eureka dashboard
- [ ] MySQL running (port 3306)
- [ ] MongoDB running (port 27017)
- [ ] Frontend restarted after backend started
- [ ] No "Cannot connect" error in browser

---

## 🎯 What's Already Correct ✅

The frontend integration is **already complete**:

1. ✅ **API Client** (`src/api/client.js`) - Correctly configured
2. ✅ **Environment** (`.env`) - Correctly set to `http://localhost:8080`
3. ✅ **API Methods** - All API calls are properly implemented
4. ✅ **Error Handling** - Proper error messages
5. ✅ **CORS Configuration** - Backend CORS is configured

**The only missing piece is running the backend services!**

---

## 🐛 Common Mistakes

### ❌ Mistake 1: Starting services in wrong order
**Fix**: Always start Eureka first, then Gateway, then others

### ❌ Mistake 2: Closing terminal windows
**Fix**: Keep all terminal windows open while services are running

### ❌ Mistake 3: Not waiting for services to start
**Fix**: Wait 30-60 seconds for each service to fully start

### ❌ Mistake 4: Not checking Eureka dashboard
**Fix**: Always verify services are registered in Eureka

### ❌ Mistake 5: Frontend not restarted
**Fix**: Restart frontend after starting backend services

---

## 📚 Detailed Documentation

- **`START_BACKEND.md`** - Complete step-by-step guide to start backend
- **`TROUBLESHOOTING.md`** - Detailed troubleshooting guide
- **`QUICK_START.md`** - Quick 3-step fix
- **`verify-backend.ps1`** - PowerShell script to verify services

---

## 🎉 Success Indicators

You'll know it's working when:

1. ✅ Eureka dashboard shows all services registered
2. ✅ No errors in service terminal logs
3. ✅ Frontend can register/login successfully
4. ✅ No "Cannot connect" error message
5. ✅ Browser console (F12) shows successful API calls

---

## 💡 Quick Test

Once services are running, test with:

```bash
# Test registration endpoint
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@test.com\",\"password\":\"password123\",\"firstName\":\"Test\",\"lastName\":\"User\"}"
```

If this works, your backend is running correctly! ✅

---

## 🆘 Still Not Working?

1. Check `TROUBLESHOOTING.md` for detailed solutions
2. Run `verify-backend.ps1` to check service status
3. Check browser console (F12) for specific errors
4. Check service logs in terminals for errors
5. Verify all prerequisites are installed correctly

---

## Summary

**The Issue**: Backend services not running  
**The Fix**: Start backend services in correct order  
**The Result**: Frontend connects successfully ✅

**Your frontend is already fully integrated - just need to start the backend!** 🚀
