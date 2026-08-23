# AI Development Prompts and Outcomes

This document records the AI prompts used during the development of the
AutoVault — Car Dealership Inventory Management System and the outcome
after each development step.

---

## 1. User Registration

### Prompt

I started working on the car dealership inventory project and needed help
implementing user registration and authentication.

### What happened

The user registration functionality was implemented.

A registration endpoint was created to:

- Accept user name, email and password.
- Check whether the email was already registered.
- Hash the password before storing it.
- Create the user in the database.
- Return the created user.

The first Git milestone was created:

`feat: implement user registration`

---

## 2. Vehicle Inventory APIs

### Prompt

I needed to implement the vehicle inventory functionality for the
car dealership project.

### What happened

Vehicle inventory APIs were implemented.

The system was able to:

- Add vehicles.
- Retrieve all vehicles.
- Search vehicles.
- Filter vehicles.
- Update vehicle information.
- Delete vehicles.
- Purchase vehicles.
- Restock vehicles.

The vehicle inventory API milestone was committed:

`feat: complete vehicle inventory APIs`

---

## 3. Git Test Database

### Prompt

I needed to make sure test/local database files were not committed to Git.

### What happened

The test database was added to `.gitignore`.

Git milestone:

`chore: ignore test database`

---

## 4. Login and JWT Authentication

### Prompt

I needed to add login functionality and JWT authentication to the
car dealership backend.

### What happened

JWT-based authentication was implemented.

The system was updated to:

- Authenticate users using email and password.
- Verify hashed passwords.
- Generate JWT access tokens.
- Decode JWT tokens.
- Identify the current user.
- Protect authenticated endpoints.
- Add admin authorization.

The authentication functionality was tested using the FastAPI Swagger
interface.

Git milestone:

`feat: add authentication and CORS support`

---

## 5. CORS and Frontend-Backend Communication

### Prompt

The React frontend needed to communicate with the FastAPI backend, and
the frontend was getting connection issues.

### What happened

CORS support was added to FastAPI.

The backend was configured to allow requests from the React development
servers:

- localhost:5173
- 127.0.0.1:5173

The frontend was then able to communicate with the backend.

---

## 6. Purchase System

### Prompt

I needed a purchase system where a logged-in customer could purchase a
vehicle and the vehicle stock would decrease.

### What happened

A purchase system was implemented.

The purchase flow became:

Customer selects vehicle
→ authentication is checked
→ vehicle availability is checked
→ purchase is created
→ vehicle quantity decreases
→ purchase is stored in the database.

A purchase route was added.

The purchase history functionality was also implemented.

Git milestone:

`feat: implement vehicle purchase history`

---

## 7. My Purchases

### Prompt

I needed a My Purchases page so that a customer could see the vehicles
they had purchased.

### What happened

A purchase-history endpoint was implemented.

The system retrieves purchases belonging to the currently logged-in user.

The purchase history displays:

- Vehicle make
- Vehicle model
- Category
- Purchase price
- Purchase date

The frontend was connected to this functionality.

---

## 8. Admin Vehicle Management

### Prompt

I needed the admin to manage vehicles in the dealership inventory.

### What happened

Admin functionality was implemented for:

- Adding vehicles.
- Editing vehicles.
- Deleting vehicles.
- Restocking vehicles.

Admin-only authorization was added so that normal customers could not
perform protected inventory operations.

---

## 9. Delete Vehicle Issue

### Prompt

delete was not working

### What happened

The delete endpoint and admin authentication were checked.

The issue was related to the authorization requirements for the delete
operation.

The endpoint was corrected and tested.

The vehicle was successfully deleted.

---

## 10. Purchase API Not Appearing in Swagger

### Prompt

I added the purchases route but the Purchases section was not appearing
in Swagger.

### What happened

The FastAPI application was checked to make sure the purchases router was
imported and included.

The purchases router was registered in the main FastAPI application.

After restarting the backend, the Purchases section appeared in Swagger.

---

## 11. Swagger Purchase Testing

### Prompt

I needed to verify the purchase API and find where the purchase appeared
after making a purchase.

### What happened

The purchase API was tested through Swagger.

The purchase endpoint successfully:

- Created a purchase.
- Returned a purchase ID.
- Returned the purchased vehicle.
- Returned the purchase price.
- Reduced the remaining stock.
- Stored the purchase date.

The My Purchases endpoint was then used to verify the purchase history.

---

## 12. React Frontend

### Prompt

I needed a frontend for the car dealership inventory system.

### What happened

A React/Vite frontend was created.

The frontend was connected to the FastAPI backend.

The application included:

- Login
- Registration
- Vehicle browsing
- Vehicle cards
- Vehicle details
- Purchase functionality
- My Purchases
- Admin dashboard
- Inventory management

---

## 13. UI Improvement

### Prompt

can we make the ui som what interesting and good to see

### What happened

The frontend UI was redesigned to make the application more modern and
professional.

The AutoVault branding and dealership-style interface were introduced.

The vehicle listing was changed into a card-based interface.

---

## 14. UI Reference

### Prompt

i want ui like this

### What happened

The frontend design was modified based on the provided UI reference.

The layout was changed to include a more modern dealership-style design,
including:

- Navigation
- Hero section
- Vehicle cards
- Search/filter area
- Dashboard styling
- Dark modern visual design

---

## 15. Backend Connection Issue

### Prompt

Unable to connect to backend.

### What happened

The frontend/backend connection was investigated.

The FastAPI health endpoint was tested:

`http://127.0.0.1:8000/health`

The response confirmed that the backend was running correctly.

The frontend was then connected to the backend API.

---

## 16. Only One Vehicle Appeared

### Prompt

verything was fine but y there is only 1 vehicle

### What happened

The API was checked using Swagger.

It showed that only one vehicle existed in the database.

The issue was therefore not the frontend.

Additional vehicle records were added to the inventory.

---

## 17. Adding Multiple Vehicles

### Prompt

i want more no of cars

### What happened

Additional vehicle records were added to the database.

Examples included:

- BMW X5
- Honda City
- Mercedes C-Class
- Tesla Model 3
- Audi A6
- Range Rover

The vehicle listing endpoint then returned multiple vehicles.

---

## 18. Public Vehicle Browsing

### Prompt

but the cars should refelct for everyone know like without login register also that should appear

### What happened

The vehicle listing endpoint was changed so that vehicle browsing did not
require authentication.

The final behavior became:

Visitors can:

- Browse vehicles.
- Search vehicles.
- View vehicle information.

Customers must log in to:

- Purchase vehicles.
- View personal purchase history.

Administrators must authenticate to:

- Add vehicles.
- Edit vehicles.
- Delete vehicles.
- Restock vehicles.

---

## 19. Authentication Issue While Adding Vehicles

### Prompt

The vehicles were not being added and the backend logs showed
401 Unauthorized.

### What happened

The backend logs showed that the POST vehicle endpoint was returning:

`401 Unauthorized`

The problem was identified as missing/invalid authentication.

Swagger authorization was configured with the admin account before
performing protected vehicle-management operations.

---

## 20. Git Development History

### Prompt

i should push it into git

### What happened

The local Git repository was checked.

Existing commits were identified.

The development history was organized into meaningful milestones instead
of creating one final commit.

The resulting history included:

- `feat: implement user registration`
- `feat: complete vehicle inventory APIs`
- `chore: ignore test database`
- `feat: add authentication and CORS support`
- `feat: implement vehicle purchase history`
- `feat: allow public vehicle browsing`
- `feat: build AutoVault frontend`

---

## 21. GitHub Repository

### Prompt

i didnt create a git repository

### What happened

A public GitHub repository was created:

`Homapriya/car-dealership-inventory`

The local repository was connected to the GitHub repository.

The existing Git history was pushed to GitHub.

---

## 22. GitHub Authentication Problem

### Prompt

remote: Permission to Homapriya/car-dealership-inventory.git denied to
vaishnavibhukya.

fatal: unable to access the repository

### What happened

The Git remote was correct, but GitHub was authenticating the local
machine using a different GitHub account.

The old GitHub credentials were removed from Windows Credential Manager.

Authentication was then performed using the correct GitHub account.

The repository was successfully pushed.

---

## 23. README

### Prompt

Deliverables include a comprehensive README.md with a clear explanation
of the project and detailed instructions for running the backend and
frontend.

### What happened

A comprehensive README was added containing:

- Project overview
- Features
- Technologies
- Architecture
- Project structure
- API endpoints
- User roles
- Authentication flow
- Purchase workflow
- Setup instructions
- Backend instructions
- Frontend instructions
- Development history
- Future improvements

---

## 24. Root .gitignore

### Prompt

gitignore is in backend

### What happened

The `.gitignore` file was moved from the backend directory to the root
of the repository.

The root `.gitignore` was updated to exclude:

- Python virtual environments
- Python cache files
- Environment files
- Database files
- Node modules
- Frontend build files
- IDE files
- Operating-system files

---

## 25. Final Documentation

### Prompt

Deliverables include:

A public Git repository link.

A comprehensive README.md.

Screenshots of the final application.

The mandatory "My AI Usage" section.

A test report.

A root PROMPTS.md containing raw, unedited AI chat logs or public chat
links.

### What happened

The repository requirements were reviewed.

The following documentation deliverables were identified:

- README.md
- PROMPTS.md
- TEST_REPORT.md
- screenshots/

The README was prepared for the required project documentation.

The remaining files were planned to be added to the root of the
repository.

---

## 26. Final Project Status

### Prompt

now what next and how much we completed

### What happened

The completed functionality was reviewed.

The project currently contains:

- React frontend
- FastAPI backend
- SQLite database
- User registration
- Login
- JWT authentication
- Vehicle inventory
- Vehicle search
- Vehicle filtering
- Vehicle purchasing
- Purchase history
- Admin dashboard
- Add vehicle
- Edit vehicle
- Delete vehicle
- Restock vehicle
- Public vehicle browsing
- Modern UI
- Git development history
- GitHub repository
- README documentation

---

## End of Development Prompt Log