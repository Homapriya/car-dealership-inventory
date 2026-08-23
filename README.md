# 🚗 AutoVault — Car Dealership Inventory Management System

AutoVault is a full-stack car dealership inventory management system that allows customers to browse vehicles, purchase cars, and view their purchase history. Administrators can manage the dealership inventory and monitor customer purchases through an admin dashboard.

---

## 📌 Project Overview

AutoVault provides a centralized platform for managing a car dealership's vehicle inventory.

The system supports:

- Customer registration and login
- JWT-based authentication
- Public vehicle browsing
- Vehicle search and filtering
- Vehicle purchasing
- Purchase history
- Admin inventory management
- Vehicle addition, editing, deletion and restocking
- Admin purchase monitoring
- Responsive and modern user interface

---

## ✨ Features

### 👤 Customer Features

- Create a new account
- Secure login using JWT authentication
- Browse available vehicles without logging in
- Search vehicles by make, model and category
- Filter vehicles by category
- View vehicle details
- Purchase available vehicles
- Automatically reduce vehicle stock after purchase
- View personal purchase history

### 👨‍💼 Admin Features

Administrators can:

- View admin dashboard
- View inventory statistics
- Add new vehicles
- Edit vehicle information
- Delete vehicles
- Restock vehicles
- View recent customer purchases
- Monitor inventory value
- Monitor purchase revenue

---

## 🔐 Security

The application uses:

- Password hashing
- JWT access tokens
- Protected customer endpoints
- Admin-only inventory operations
- Authentication-based purchase operations

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │      React UI       │
                    │     AutoVault       │
                    └──────────┬──────────┘
                               │
                               │ HTTP / REST API
                               ▼
                    ┌─────────────────────┐
                    │      FastAPI        │
                    │      Backend        │
                    └──────────┬──────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
                ▼              ▼              ▼
           Authentication   Vehicles      Purchases
                │              │              │
                └──────────────┼──────────────┘
                               ▼
                    ┌─────────────────────┐
                    │      Database       │
                    │     SQLAlchemy      │
                    └─────────────────────┘