# Multi-Service Booking System

## Overview

A full-stack Multi-Service Booking Platform that enables users to discover and book service providers across multiple categories. The system is built with React.js, Django REST Framework, and PostgreSQL, with secure online payments powered by Razorpay.

The platform supports a competitive slot-booking workflow where multiple users can reserve the same service slot before payment. The service provider reviews all booking requests and accepts one booking. Once accepted, the selected customer must complete payment within 2 hours. If payment is not completed within the deadline, the slot is automatically released and becomes available for other users.

---

## Features

### User Features

* User registration and authentication using JWT.
* Browse available services and service providers.
* View provider profiles, pricing, and available slots.
* Book service slots.
* Track booking status and payment status.
* Secure online payments via Razorpay.
* Booking history and order management.

### Service Provider Features

* Partner registration and profile management.
* Create and manage service listings.
* Configure available booking slots.
* View incoming booking requests.
* Accept or reject booking requests.
* Manage active and completed bookings.
* Track earnings and service performance.

### Booking Workflow

1. Multiple users can submit booking requests for the same slot.
2. No payment is required during the initial booking request.
3. The service provider reviews all requests.
4. The provider accepts one booking request.
5. The selected customer receives a payment request.
6. The customer must complete payment within 2 hours.
7. If payment is successful, the booking is confirmed.
8. If payment is not completed within 2 hours:

   * The booking expires.
   * The slot becomes available again.
   * Other users can request the slot.

### Payment Management

* Razorpay payment integration.
* Secure payment verification.
* Payment status tracking.
* Automatic booking expiration for unpaid orders.
* Booking confirmation after successful payment.

### Admin Features

* Manage users and service providers.
* Monitor bookings and transactions.
* View platform analytics and reports.
* Service and category management.

---

## Technology Stack

### Frontend

* React.js
* JavaScript (ES6+)
* Axios
* React Router
* Context API

### Backend

* Python
* Django
* Django REST Framework
* JWT Authentication (Simple JWT)

### Database

* PostgreSQL

### Payment Gateway

* Razorpay

### Additional Tools

* Django Filters
* CORS Headers
* REST APIs

---

## System Architecture

Frontend (React.js)

⬇

REST API (Django REST Framework)

⬇

PostgreSQL Database

⬇

Razorpay Payment Gateway

---

## Core Modules

* Authentication & Authorization
* User Management
* Service Management
* Provider Management
* Slot Management
* Booking Management
* Payment Management
* Analytics & Reporting

---

## Security Features

* JWT-based authentication
* Role-based access control
* Secure payment verification
* Input validation and serializer validation
* API throttling and rate limiting
* Protected API endpoints

---


## Future Enhancements

* Real-time notifications
* Email and SMS reminders
* Service provider dashboards
* Advanced analytics
* Refund management
* Coupon and discount system
* Multi-location support
* Mobile application support

---