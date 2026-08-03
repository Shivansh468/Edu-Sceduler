# EduScheduler

EduScheduler is a modern, automated timetable generation and management system designed for educational institutions. It provides a seamless interface for administrators, faculty, and students to manage schedules, classrooms, and faculty assignments efficiently. The deterministic engine at its core ensures conflict-free and optimized timetables.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, TanStack Router
- **Backend:** Node.js, Express.js
- **ORM:** Prisma
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)

## Key Features

- **Role-Based Access Control:** Secure JWT-based authentication for Admins, Faculty, and Students, ensuring users only access relevant features and data.
- **Faculty & Classroom Management:** Full CRUD (Create, Read, Update, Delete) functionality for managing faculty members and classroom resources.
- **Deterministic Timetable Engine:** A powerful core feature that automatically generates optimized, conflict-free schedules based on predefined constraints like faculty availability, classroom capacity, and subject requirements.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/)
- [MySQL](https://www.mysql.com/)

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Shivansh468/Edu-Sceduler.git
    cd Edu-Scheduler
    ```

2.  **Backend Setup:**

    a. Navigate to the backend directory:
    ```bash
    cd backend
    ```

    b. Install dependencies:
    ```bash
    npm install
    ```

    c. Set up your environment variables. Create a file named `.env` in the `backend` directory and add your database connection string:

    ```env
    DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
    ```
    *Replace `USER`, `PASSWORD`, `HOST`, `PORT`, and `DATABASE` with your MySQL credentials.*
    *Example: `DATABASE_URL="mysql://root:password@localhost:3306/eduscheduler"`*

    d. Push the database schema to your MySQL database using Prisma:
    ```bash
    npx prisma db push
    ```

    e. (Optional) Seed the database with initial data:
    ```bash
    node seed.js
    ```

3.  **Frontend Setup:**

    a. Navigate back to the root project directory:
    ```bash
    cd ..
    ```

    b. Install frontend dependencies:
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the backend server:**
    (From the `backend` directory)
    ```bash
    npm run dev
    ```
    The backend server will start on the port specified in your configuration (e.g., `http://localhost:3000`).

2.  **Start the frontend development server:**
    (From the root project directory)
    ```bash
    npm run dev
    ```
    The frontend application will be available at `http://localhost:5173`.

You can now access the application in your browser.
