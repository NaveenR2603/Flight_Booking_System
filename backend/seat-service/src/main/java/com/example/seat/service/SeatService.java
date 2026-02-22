package com.example.seat.service;

import com.example.seat.dto.*;

import java.util.List;

public interface SeatService {

    List<SeatView> getSeatsForFlight(String flightId);

    SeatView lockSeat(String userId, SeatLockRequest request);

    SeatView updateSeatAvailability(String userId, SeatUpdateRequest request);

    SeatView upgradeSeatClass(String userId, SeatUpgradeRequest request);
}

