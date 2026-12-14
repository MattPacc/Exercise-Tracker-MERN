# Full-Stack-MERN

## Overview

The **Full-Stack MERN Project** is a web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides a comprehensive solution for creating, managing, and displaying exercises, demonstrating the capabilities of a modern web application.

## Features

- Log, edit and delete exercises with a clean, responsive UI that follows your system's light or dark mode
- Summary stats: entries logged, total volume (in kg, across units), heaviest lift, most-logged exercise
- Search and sort by name, reps, weight or date
- Date picker, inline toast messages, and a two-click delete to prevent accidents
- Shareable edit links (`/edit/:id`) that survive a page refresh
- Hardened REST API: input validation, security headers, rate limiting, safe error messages
- CI on every push (audit, tests, build) and weekly Dependabot updates

## Installation

### Prerequisites

- Node.js 22.9 or newer
- npm
- MongoDB

### Steps

1. Clone the repository:
    ```bash
    git clone <repository-url>
    ```

2. Navigate to the project directory:
    ```bash
    cd Full-Stack-MERN-main
    ```

3. Install backend dependencies:
    ```bash
    cd exercise-rest
    npm install
    ```

4. Install frontend dependencies:
    ```bash
    cd ../exercise-ui
    npm install
    ```

5. Copy `exercise-rest/.env.example` to `exercise-rest/.env` and set your values (`.env` is git-ignored, so never commit it):
    ```
    MONGODB_CONNECT_STRING=mongodb://127.0.0.1:27017/exercises
    PORT=3000
    ```

## Usage

1. Start the backend server (port 3000; use `npm run dev` to restart on file changes):
    ```bash
    cd exercise-rest
    npm start
    ```

2. Start the frontend dev server (Vite, port 5173; it forwards `/exercises` calls to the backend):
    ```bash
    cd ../exercise-ui
    npm start
    ```

3. Open your browser and navigate to `http://localhost:5173` to view the application.

Run the frontend tests with `npm test` and build for production with `npm run build` in `exercise-ui`.

## API Endpoints

### Exercises

- **GET** `/exercises`: Get all exercises
- **POST** `/exercises`: Add a new exercise
- **GET** `/exercises/:id`: Get a specific exercise by ID
- **PUT** `/exercises/:id`: Update a specific exercise by ID
- **DELETE** `/exercises/:id`: Delete a specific exercise by ID

## Database Schema

### Exercises
  - `_id`: ObjectId
  - `name`: string, 1-100 characters
  - `reps`: integer, at least 1
  - `weight`: integer, at least 1
  - `unit`: `kgs` or `lbs`
  - `date`: string, `MM-DD-YY`

## Technologies Used

- **Frontend**: React 19, React Router, Vite, Vitest
- **Backend**: Node.js, Express 5, Mongoose, Helmet, express-rate-limit, express-validator
- **Database**: MongoDB
- **Other Tools**: Postman for API testing, npm for package management

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.

## Contact

For any inquiries, please contact:
- [Matthew Paccione](mailto:matthew.j.paccione@gmail.com)
