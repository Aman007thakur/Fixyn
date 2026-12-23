
# Cloud Database Smoke Testing

Date: 23 December 2026

## Environment

- Node.js
- Express.js
- Mongoose 9
- MongoDB Atlas
- React and Vite

## Test Checklist

- [x] Backend connects to MongoDB Atlas.
- [x] Database readiness endpoint returns HTTP 200.
- [x] New customer registration works.
- [x] Password is stored as a bcrypt hash.
- [x] Incorrect login credentials are rejected.
- [x] Correct login credentials are accepted.
- [x] Service categories load successfully.
- [x] Service request creation works.
- [x] Data is visible in MongoDB Atlas.
- [x] Data persists after backend restart.
- [x] Technician registration works.
- [x] Eligible technician can view service requests.

## Objective

Validate cloud database connectivity, authentication,
database operations and persistent data storage before
production deployment.
