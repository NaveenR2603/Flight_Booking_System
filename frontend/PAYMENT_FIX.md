# Payment Flow Fixes

## Issues Fixed

### 1. **Seat Data Retrieval**
- **Problem**: Payment was trying to get seats from `localStorage.getItem("selectedSeats")` but seats are stored in `bookingData.selectedSeats`
- **Fix**: Changed to use `bookingData.selectedSeats` directly

### 2. **Payment Button Disabled Logic**
- **Problem**: Button was disabled for card mode even when card validation passed, and UPI mode required card validation
- **Fix**: Updated `isCardValid` to return `true` for UPI mode, allowing payment without card details

### 3. **Error Handling**
- **Problem**: Generic error messages didn't show actual API errors
- **Fix**: Enhanced error handling to extract and display:
  - API error messages
  - Validation violations
  - Network errors
  - Added console logging for debugging

### 4. **Amount Precision**
- **Problem**: Payment amounts might have floating point precision issues
- **Fix**: Round amounts to 2 decimal places before sending to API

### 5. **Authentication Check**
- **Problem**: No clear redirect if user not logged in
- **Fix**: Added redirect to login page if token missing

## How Payment Flow Works Now

1. **User clicks "Pay Securely"**
   - Checks if logged in (token exists)
   - Validates card details (if card mode) OR allows UPI mode without card validation

2. **Booking Creation**
   - Extracts `flightId` from `selectedFlight`
   - Extracts `seatId` from `bookingData.selectedSeats[0]?.seatId` or defaults to "1A"
   - Calls `POST /booking/create` with `{ flightId, seatId }`
   - Gets back `{ pnr, bookingId }`

3. **Payment Processing**
   - Calls `POST /payment/process` with `{ bookingId, amount }`
   - Amount is rounded to 2 decimals
   - Payment status set to SUCCESS

4. **Success**
   - Stores booking data with PNR in localStorage
   - Navigates to `/booking-success`

## Debugging Payment Issues

### Check Browser Console
- Look for console.log messages:
  - "Creating booking with flightId..."
  - "Booking created: ..."
  - "Processing payment for bookingId..."
  - "Payment processed successfully"

### Common Issues

1. **"Please login to complete booking"**
   - User not logged in
   - Token expired or missing
   - Solution: Login again

2. **"Booking not found"**
   - Booking creation failed
   - Check if flightId is valid
   - Check backend logs for booking service errors

3. **"You cannot pay for another user's booking"**
   - User ID mismatch
   - Token might be for different user
   - Solution: Logout and login again

4. **"Payment failed" (generic)**
   - Check browser console for detailed error
   - Check Network tab for API response
   - Verify backend services are running

### Backend Checks

1. **Booking Service Running?**
   ```bash
   curl http://localhost:9003/actuator/health
   ```

2. **API Gateway Routing?**
   ```bash
   curl http://localhost:8080/booking/create
   # Should route to booking-service
   ```

3. **Authentication Working?**
   - Check if token is being forwarded correctly
   - Verify `X-User-Id` header in backend logs

## Testing Payment

1. **Login** → Get token
2. **Search Flights** → Select a flight
3. **Go through booking flow**:
   - Choose fare
   - Enter details
   - Select extras
   - Select seat (or skip)
   - Payment page
4. **For Card Payment**: Fill card details OR **For UPI**: Just click "Pay Securely"
5. **Check console** for logs
6. **Verify** booking-success page shows PNR
