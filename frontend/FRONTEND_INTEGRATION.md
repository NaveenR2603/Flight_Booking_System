# Frontend Integration Guide

## Overview
This document describes the frontend integration for connecting flights search and cancellation with refunds features.

## Features Integrated

### 1. Connecting Flights Search

#### Location
- **File**: `src/pages/FlightResults.jsx`

#### Features
- Toggle between direct flights and connecting flights
- Display connecting flights with layover information
- Show multiple flight segments with layover times
- Book connecting flights seamlessly

#### UI Components
- **Toggle Button**: Switch between "Show Direct Only" and "Show Connecting Flights"
- **Connecting Flight Cards**: Display multiple segments with:
  - Departure and arrival times for each segment
  - Layover duration and location
  - Total price for the entire journey
  - Flight numbers for each segment

#### API Integration
- Uses `flightApi.searchWithConnections()` to fetch connecting flight options
- Automatically searches for connecting flights when direct flights are loaded
- Filters to show only multi-segment flights (excludes direct flights)

#### Example Flow
1. User searches for flights (e.g., DEL → SIN)
2. System fetches both direct and connecting flights
3. User can toggle to view connecting options
4. Connecting flights show segments with layover information
5. User clicks "Book Connecting Flight" to proceed with booking

---

### 2. Cancellation with Refunds

#### Location
- **File**: `src/pages/passenger/PassengerDashboard.jsx`

#### Features
- Cancel bookings via API
- Automatic refund processing for paid bookings
- Refund status display with amount and payment ID
- Loading states during cancellation

#### UI Components
- **Cancel Button**: Available for each flight (except delayed flights)
- **Confirmation Modal**: Asks user to confirm cancellation
- **Refund Result Modal**: Shows cancellation result with refund details

#### API Integration
- Uses `bookingApi.cancel(pnr)` to cancel bookings
- Receives `CancelBookingResponse` with refund information
- Updates local state to reflect cancelled status

#### Refund Display
- **If Refund Processed**:
  - Shows green success indicator
  - Displays refund amount
  - Shows refund payment ID
  - Includes processing time estimate (5-7 business days)

- **If No Refund**:
  - Shows yellow info indicator
  - Explains why no refund (not paid or already cancelled)

#### Example Flow
1. User clicks "Cancel" button on a flight
2. Confirmation modal appears
3. User confirms cancellation
4. API call is made to cancel booking
5. Refund modal shows result:
   - If booking was paid: Shows refund amount and payment ID
   - If booking was not paid: Shows no refund message
6. Flight status updates to "Cancelled"

---

## API Endpoints Used

### Connecting Flights
```
POST /flights/search/connections
Body: {
  source: string,
  destination: string,
  date: LocalDate,
  includeConnecting: boolean,
  maxLayoverMinutes: number
}
Response: ConnectingFlightResponse[]
```

### Cancellation
```
POST /booking/cancel
Body: { pnr: string }
Response: CancelBookingResponse {
  bookingId: string,
  pnr: string,
  status: BookingStatus,
  cancelledAt: Instant,
  refundProcessed: boolean,
  refundPaymentId: string | null,
  refundAmount: number
}
```

---

## State Management

### FlightResults Component
- `apiFlights`: Direct flights from API
- `connectingFlights`: Multi-segment connecting flights
- `showConnections`: Toggle state for displaying connecting flights
- `loading`: Loading state for API calls

### PassengerDashboard Component
- `flights`: List of user's flights with PNR
- `isModalOpen`: Confirmation modal visibility
- `isRefundModalOpen`: Refund result modal visibility
- `cancelling`: Loading state during cancellation
- `cancelResult`: Result from cancellation API call

---

## Error Handling

### Connecting Flights
- If API fails, falls back to showing only direct flights
- Gracefully handles empty results

### Cancellation
- Shows error alerts if cancellation fails
- Handles network errors and API errors
- Validates PNR before making API call

---

## Testing Checklist

### Connecting Flights
- [ ] Search for flights with no direct routes (should show connecting options)
- [ ] Toggle between direct and connecting flights
- [ ] Verify layover times are displayed correctly
- [ ] Test booking a connecting flight
- [ ] Verify all segments are shown correctly

### Cancellation
- [ ] Cancel a confirmed (paid) booking (should show refund)
- [ ] Cancel a pending booking (should show no refund)
- [ ] Cancel an already cancelled booking (should handle gracefully)
- [ ] Test error handling (invalid PNR, network errors)
- [ ] Verify UI updates after cancellation

---

## Future Enhancements

1. **Connecting Flights**:
   - Filter by layover duration
   - Sort by total duration or price
   - Show multiple connection options (2+ layovers)
   - Display airport information for layovers

2. **Cancellation**:
   - Cancellation policy display
   - Partial refunds for partially used tickets
   - Refund history page
   - Email notifications for refunds

---

## Notes

- Connecting flights search runs automatically when direct flights are loaded
- Only multi-segment flights are shown in connecting flights view
- Refund processing is automatic for confirmed bookings
- All API calls include authentication tokens via interceptors
