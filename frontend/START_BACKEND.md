# How to Start Backend Services - Step by Step

## ⚠️ The Issue
**Error**: "Cannot connect to backend at http://localhost:8080"

**Cause**: Backend microservices are not running.

## ✅ Solution: Start Backend Services in Order

### Prerequisites Check

1. **Java 17+ installed**
   ```bash
   java -version
   # Should show version 17 or higher
   ```

2. **Maven installed**
   ```bash
   mvn -version
   # Should show Maven version
   ```

3. **MySQL running** (port 3306)
   ```bash
   # Check MySQL
   mysql -u root -proot -e "SELECT 1"
   # If not running, start MySQL service
   ```

4. **MongoDB running** (port 27017)
   ```bash
   # Check MongoDB
   mongosh --eval "db.adminCommand('ping')"
   # If not running, start MongoDB service
   ```

---

## 🚀 Step-by-Step: Start Backend Services

### **IMPORTANT**: Start services in this exact order!

### Step 1: Start Eureka Server (Service Discovery)
**Open Terminal 1:**
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl eureka-server spring-boot:run
```

**Wait for**: 
```
Started EurekaServerApplication in X.XXX seconds
```

**Verify**: Open browser → http://localhost:8761
- You should see Eureka dashboard
- No services registered yet (that's normal)

---

### Step 2: Start API Gateway
**Open Terminal 2** (NEW terminal, keep Terminal 1 running):
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl api-gateway spring-boot:run
```

**Wait for**:
```
Started ApiGatewayApplication in X.XXX seconds
```

**Verify**: 
- Check Eureka dashboard → Should see `API-GATEWAY` registered
- Test: `curl http://localhost:8080/actuator/health` (optional)

---

### Step 3: Start Auth Service
**Open Terminal 3** (NEW terminal):
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl auth-service spring-boot:run
```

**Wait for**:
```
Started AuthServiceApplication in X.XXX seconds
```

**Verify**:
- Check Eureka dashboard → Should see `AUTH-SERVICE` registered
- Check for database connection errors (should connect to MySQL)

---

### Step 4: Start Flight Service (Optional for registration, required for flight search)
**Open Terminal 4** (NEW terminal):
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl flight-service spring-boot:run
```

**Wait for**:
```
Started FlightServiceApplication in X.XXX seconds
```

---

### Step 5: Start Booking Service (Required for booking)
**Open Terminal 5** (NEW terminal):
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl booking-service spring-boot:run
```

**Wait for**:
```
Started BookingServiceApplication in X.XXX seconds
```

---

### Step 6: Start Seat Service (Optional)
**Open Terminal 6** (NEW terminal):
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl seat-service spring-boot:run
```

---

### Step 7: Start Notification Service (Optional)
**Open Terminal 7** (NEW terminal):
```bash
cd D:\FSJ\FlightBooking-System-FE\backend
mvn -pl notification-service spring-boot:run
```

---

## ✅ Verification Checklist

### 1. Check Eureka Dashboard
Open: **http://localhost:8761**

**You should see**:
- ✅ API-GATEWAY
- ✅ AUTH-SERVICE
- ✅ FLIGHT-SERVICE (if started)
- ✅ BOOKING-SERVICE (if started)
- ✅ SEAT-SERVICE (if started)
- ✅ NOTIFICATION-SERVICE (if started)

### 2. Test API Gateway
```bash
# Test health endpoint
curl http://localhost:8080/actuator/health

# Or test auth endpoint
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@test.com\",\"password\":\"password123\",\"firstName\":\"Test\",\"lastName\":\"User\"}"
```

### 3. Check Frontend Connection
1. Open frontend: `http://localhost:5173`
2. Try to register/login
3. Check browser console (F12) for errors
4. Should NOT see "Cannot connect to backend" error

---

## 🎯 Minimum Services for Registration

**For registration/login to work, you need at least:**
1. ✅ Eureka Server (port 8761)
2. ✅ API Gateway (port 8080)
3. ✅ Auth Service (port 9001)
4. ✅ MySQL Database (port 3306)

**Other services are optional** but needed for:
- Flight Service → Flight search
- Booking Service → Create bookings
- Seat Service → Seat selection
- Notification Service → Notifications

---

## 🐛 Common Issues

### Issue 1: Port Already in Use
**Error**: `Port 8080 is already in use`

**Solution**:
```bash
# Windows: Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Issue 2: MySQL Connection Failed
**Error**: `Cannot connect to MySQL`

**Solution**:
1. Start MySQL service
2. Verify credentials in `backend/auth-service/src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       username: root
       password: root
   ```

### Issue 3: MongoDB Connection Failed
**Error**: `Cannot connect to MongoDB`

**Solution**:
1. Start MongoDB service
2. Verify MongoDB is running on port 27017

### Issue 4: Eureka Not Starting
**Error**: `Eureka server not starting`

**Solution**:
1. Check if port 8761 is available
2. Check Java version (must be 17+)
3. Check Maven is installed correctly

### Issue 5: Services Not Registering in Eureka
**Symptom**: Services start but don't appear in Eureka dashboard

**Solution**:
1. Ensure Eureka started FIRST
2. Wait 30-60 seconds for registration
3. Check service logs for registration errors
4. Verify Eureka URL in service `application.yml`:
   ```yaml
   eureka:
     client:
       service-url:
         defaultZone: http://localhost:8761/eureka/
   ```

---

## 📝 Quick Reference

### Service Ports
- Eureka Server: **8761**
- API Gateway: **8080**
- Auth Service: **9001**
- Flight Service: **9002**
- Booking Service: **9003**
- Seat Service: **9004**
- Notification Service: **9005**

### Database Ports
- MySQL: **3306** (for Auth Service)
- MongoDB: **27017** (for other services)

### Frontend Port
- React App: **5173** (default Vite port)

---

## 🎉 Success Indicators

✅ **Backend is running correctly when:**
1. Eureka dashboard shows all started services
2. No errors in service terminal logs
3. Frontend can make API calls without "Cannot connect" error
4. Registration/login works
5. Flight search works (if Flight Service started)

---

## 💡 Pro Tips

1. **Keep terminals open**: Don't close terminals where services are running
2. **Start in order**: Always start Eureka first, then Gateway, then others
3. **Wait for startup**: Each service takes 30-60 seconds to start
4. **Check logs**: Look for errors in terminal output
5. **Use Eureka dashboard**: Best way to verify services are running

---

## 🔄 Restarting Services

If you need to restart:
1. Stop all services (Ctrl+C in each terminal)
2. Start again in order (Eureka → Gateway → Others)
3. Wait for all services to register in Eureka

---

## 📞 Still Having Issues?

1. Check `TROUBLESHOOTING.md` for detailed troubleshooting
2. Check browser console (F12) for specific errors
3. Check service logs in terminals
4. Verify all prerequisites are installed
5. Ensure databases are running
