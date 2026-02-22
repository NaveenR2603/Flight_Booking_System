# Frontend–Backend Integration Guide

## Overview

The Flight Booking frontend (Vite + React) is integrated with the Spring Boot microservices backend via the API Gateway.

## Prerequisites

- **MySQL** (port 3306) for Auth Service
- **MongoDB** (port 27017) for Flight, Booking, Seat, Notification services
- **Java 17+** and **Maven** for backend

## Running the System

### 1. Start Infrastructure

```bash
# Start MySQL and MongoDB (Docker example)
docker run -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD=root mysql:8
docker run -d -p 27017:27017 mongo:7
```

### 2. Start Backend (in order)

```bash
cd backend

# 1. Eureka Server
mvn -pl eureka-server spring-boot:run

# 2. API Gateway (new terminal)
mvn -pl api-gateway spring-boot:run

# 3. Auth Service
mvn -pl auth-service spring-boot:run

# 4. Flight Service
mvn -pl flight-service spring-boot:run

# 5. Booking Service
mvn -pl booking-service spring-boot:run

# 6. Seat Service
mvn -pl seat-service spring-boot:run

# 7. Notification Service
mvn -pl notification-service spring-boot:run
```

### 3. Start Frontend

```bash
# From project root
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`, API Gateway at `http://localhost:8080`.

## Configuration

- **Frontend**: `.env` sets `VITE_API_URL=http://localhost:8080`
- **Backend**: Each service uses `application.yml`; update DB URLs if needed

## Integrated Flows

| Flow | Frontend | Backend |
|------|----------|---------|
| **Register** | Signup → `POST /auth/register` | Auth Service (MySQL) |
| **Login** | Login → `POST /auth/login` | Auth Service, JWT stored |
| **Flight Search** | Home → Flights → `POST /flights/search` | Flight Service (MongoDB) |
| **Booking** | Booking flow → `POST /booking/create` | Booking Service |
| **Payment** | StepPayment → `POST /payment/process` | Booking Service |

## API Endpoints (via Gateway :8080)

- `POST /auth/register` – Register
- `POST /auth/login` – Login (returns JWT)
- `POST /flights/search` – Search flights `{ source, destination, date }`
- `POST /booking/create` – Create booking (requires auth)
- `GET /booking/{pnr}` – Get booking by PNR
- `POST /payment/process` – Process payment (requires auth)

## Auth

- Token stored in `localStorage` as `token`
- Role stored as `role` (USER, ADMIN)
- API client adds `Authorization: Bearer <token>` to requests
- Gateway forwards `X-User-Id` and `X-User-Roles` to downstream services
