# Hospital and Patient Management System API

RESTful backend built with **Node.js**, **Express**, **MongoDB Atlas (Mongoose)**, and **JWT authentication** with role-based access control (`admin`, `doctor`, `receptionist`, `patient`).

## Tech Stack
- **Runtime & Framework:** Node.js, Express.js
- **Database & ODM:** MongoDB Atlas, Mongoose
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `dotenv`, `cors`

## Project Structure
```text
hospital-management-api/
├── config/          # MongoDB Atlas connection setup
├── middleware/      # JWT authentication & role authorization middleware
├── models/          # Mongoose schemas (User, Patient, Appointment)
├── routes/          # Express API routes (auth, doctors, patients, appointments)
├── server.js        # Express app entry point
└── package.json
