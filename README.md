# express-ts-postgres-crud
# Express TypeScript PostgreSQL CRUD API

A RESTful User CRUD API built with **Express.js**, **TypeScript**, and **PostgreSQL** (`node-postgres`).

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL (`pg`)
- **Environment:** `dotenv`

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Root health check |
| `POST` | `/api/v1/users` | Create a new user |
| `GET` | `/api/v1/users` | Get all users |
| `GET` | `/api/v1/users/:id` | Get a single user by ID |
| `PUT` | `/api/v1/users/:id` | Update a user (partial update supported) |
| `DELETE` | `/api/v1/users/:id` | Delete a user by ID |

## Setup & Run

1. **Install dependencies:**
   ```bash
   npm install