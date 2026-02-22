# Flight Connections & Cancellation Refunds Implementation

## Overview

Enhanced Flight and Booking services with:
1. **Connecting Flights/Layovers Logic** - Search for multi-leg flights with layovers
2. **Enhanced Cancellation with Automatic Refunds** - Automatic refund processing when cancelling paid bookings

---

## 1. Connecting Flights & Layovers

### New Endpoint

**POST** `/flights/search/connections`

**Request Body:**
```json
{
  "source": "BLR",
  "destination": "DEL",
  "date": "2025-02-20",
  "includeConnecting": true,
  "maxLayoverMinutes": 240
}
```

**Response:**
```json
[
  {
    "segments": [
      {
        "flightId": "flight-id-1",
        "flightNumber": "SH100",
        "source": "BLR",
        "destination": "BOM",
        "departureTime": "2025-02-20T07:00:00",
        "arrivalTime": "2025-02-20T08:15:00",
        "price": 4000.0
      },
      {
        "flightId": "flight-id-2",
        "flightNumber": "SH101",
        "source": "BOM",
        "destination": "DEL",
        "departureTime": "2025-02-20T10:00:00",
        "arrivalTime": "2025-02-20T12:00:00",
        "price": 5000.0
      }
    ],
    "totalPrice": 9000.0,
    "totalDurationMinutes": 300,
    "layoverMinutes": 105,
    "via": "BOM"
  }
]
```

### Features

- **Direct Flights**: Returns direct flights first
- **Connecting Flights**: Finds flights with 1 layover
- **Layover Validation**: Ensures layover time is within `maxLayoverMinutes` (default 4 hours)
- **Sorted by Price**: Results sorted by total price (cheapest first)
- **Route Discovery**: Automatically finds intermediate airports for connections

### Algorithm

1. Search for direct routes (source → destination)
2. Find all routes from source (source → intermediate)
3. Find routes from intermediate to destination
4. Match flights where:
   - First flight arrives before second flight departs
   - Layover time is within maxLayoverMinutes
5. Combine into connecting flight options

### Example Usage

```javascript
// Search with connections
const results = await flightApi.searchWithConnections("BLR", "DEL", "2025-02-20");

results.forEach(option => {
  if (option.segments.length === 1) {
    console.log("Direct flight:", option.segments[0].flightNumber);
  } else {
    console.log("Connecting via", option.via, "with", option.layoverMinutes, "min layover");
  }
});
```

---

## 2. Enhanced Cancellation with Refunds

### Updated Endpoint

**POST** `/booking/cancel`

**Request Body:**
```json
{
  "pnr": "ABC12345"
}
```

**Response:**
```json
{
  "bookingId": "booking-id",
  "pnr": "ABC12345",
  "status": "CANCELLED",
  "cancelledAt": "2025-02-19T10:30:00Z",
  "refundProcessed": true,
  "refundPaymentId": "payment-refund-id",
  "refundAmount": 100.0
}
```

### Features

- **Automatic Refund**: If booking status is CONFIRMED (payment made), refund is automatically processed
- **Refund Tracking**: Returns refund payment ID and amount
- **Status Check**: Prevents duplicate cancellations
- **User Validation**: Only booking owner can cancel

### Cancellation Flow

1. **Validate** booking exists and belongs to user
2. **Check Status** - if already cancelled, return existing cancellation info
3. **Update Status** - set booking to CANCELLED
4. **Check Payment** - if booking was CONFIRMED:
   - Find successful payment for booking
   - Call `PaymentService.refundForBooking()`
   - Create refund payment record (status: REFUNDED)
5. **Return Response** - includes refund details

### Refund Logic

- **Refund Amount**: Full booking amount
- **Refund Status**: Creates new Payment record with status `REFUNDED`
- **Provider**: Uses "MOCK" provider (can be replaced with real payment gateway)
- **Transaction ID**: Generated as "REF-{UUID}"

### Example Usage

```javascript
// Cancel booking
const cancelResponse = await bookingApi.cancel("ABC12345");

if (cancelResponse.refundProcessed) {
  console.log(`Refund of ₹${cancelResponse.refundAmount} processed`);
  console.log(`Refund Payment ID: ${cancelResponse.refundPaymentId}`);
} else {
  console.log("No refund - booking was not paid");
}
```

---

## Database Changes

### Flight Service (MongoDB)

**Routes Collection:**
- Added indexes for `source` and `destination` lookups
- Supports connecting routes via intermediate airports

**Flights Collection:**
- No changes - uses existing structure

### Booking Service (MongoDB)

**Payments Collection:**
- New query: `findFirstByBookingIdAndStatusOrderByCreatedAtDesc`
- Used to find successful payment for refund processing

**Bookings Collection:**
- No changes - uses existing status field

---

## API Integration

### Frontend Updates

**Flight API (`src/api/flights.js`):**
```javascript
flightApi.searchWithConnections(source, destination, date, includeConnecting, maxLayoverMinutes)
```

**Booking API (`src/api/booking.js`):**
```javascript
bookingApi.cancel(pnr) // Now returns CancelBookingResponse
```

---

## Testing

### Test Connecting Flights

1. **Create Routes:**
   ```bash
   POST /flights/routes
   {
     "source": "BLR",
     "destination": "BOM",
     "connecting": false
   }
   
   POST /flights/routes
   {
     "source": "BOM",
     "destination": "DEL",
     "connecting": false
   }
   ```

2. **Create Flights:**
   ```bash
   POST /flights
   {
     "flightNumber": "SH100",
     "routeId": "blr-bom-route-id",
     "aircraftId": "aircraft-id",
     "departureTime": "2025-02-20T07:00:00",
     "arrivalTime": "2025-02-20T08:15:00",
     "basePrice": 4000
   }
   ```

3. **Search with Connections:**
   ```bash
   POST /flights/search/connections
   {
     "source": "BLR",
     "destination": "DEL",
     "date": "2025-02-20",
     "includeConnecting": true
   }
   ```

### Test Cancellation with Refund

1. **Create Booking:**
   ```bash
   POST /booking/create
   {
     "flightId": "flight-id",
     "seatId": "1A"
   }
   ```

2. **Process Payment:**
   ```bash
   POST /payment/process
   {
     "bookingId": "booking-id",
     "amount": 100.0
   }
   ```

3. **Cancel Booking:**
   ```bash
   POST /booking/cancel
   {
     "pnr": "PNR12345"
   }
   ```

4. **Verify Refund:**
   - Check response has `refundProcessed: true`
   - Check `refundPaymentId` and `refundAmount`
   - Query payments collection for refund record

---

## Error Handling

### Connecting Flights

- **No Route Found**: Returns empty list (no direct or connecting routes)
- **No Flights**: Returns empty list (routes exist but no flights on date)
- **Invalid Date**: Validation error (must be future or present)

### Cancellation

- **Booking Not Found**: `ResourceNotFoundException`
- **Unauthorized**: `BadRequestException` - "You cannot cancel another user's booking"
- **Refund Failure**: Logged but doesn't fail cancellation (booking still cancelled)

---

## Future Enhancements

1. **Multi-Leg Connections**: Support 2+ layovers
2. **Layover Optimization**: Filter by minimum/maximum layover preferences
3. **Refund Policies**: Different refund amounts based on cancellation time
4. **Partial Refunds**: Support partial refunds for cancellations
5. **Refund Status Tracking**: Track refund processing status separately
