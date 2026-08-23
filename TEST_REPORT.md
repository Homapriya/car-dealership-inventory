# Test Report

## 1. Testing Overview

The AutoVault Car Dealership Inventory Management System was tested
to verify authentication, vehicle management, purchasing,
inventory management, and frontend functionality.

## 2. Environment

- Operating System: Windows
- Backend: FastAPI
- Frontend: React + Vite
- Database: SQLite
- API Testing: Swagger / OpenAPI

## 3. Test Results

| Test Case | Expected Result | Result |
|---|---|---|
| User Registration | User account created successfully | PASS |
| User Login | JWT token generated | PASS |
| Invalid Login | Authentication rejected | PASS |
| Public Vehicle Listing | Vehicles visible without login | PASS |
| Vehicle Search | Matching vehicles displayed | PASS |
| Add Vehicle | New vehicle added | PASS |
| Edit Vehicle | Vehicle information updated | PASS |
| Delete Vehicle | Vehicle removed | PASS |
| Restock Vehicle | Quantity increased | PASS |
| Purchase Vehicle | Purchase created and stock reduced | PASS |
| Out-of-Stock Purchase | Purchase rejected | PASS |
| My Purchases | User purchases displayed | PASS |
| Admin Dashboard | Admin information displayed | PASS |
| Unauthorized Admin Access | Access rejected | PASS |

## 4. API Verification

FastAPI Swagger documentation was used to verify the REST API endpoints.

Endpoint:

http://127.0.0.1:8000/docs

## 5. Result

All tested core application features passed successfully.