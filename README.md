# HIMS - Ambulance Vehicle Management API

This is the backend API for the HIMS (Health Information Management System) Ambulance Vehicle Management module. It provides endpoints for managing vehicles, drivers, bookings, and other related resources.

## Features

*   **Vehicle Management:** CRUD operations for ambulance vehicles.
*   **Driver Management:** CRUD operations for drivers.
*   **Booking Management:** Create, read, update, and delete bookings for ambulance services.
*   **Booking Type Management:** Manage different types of bookings (e.g., emergency, non-emergency).
*   **Vehicle Type Management:** Manage different types of vehicles (e.g., Basic Life Support, Advanced Life Support).
*   **Document Management:** Upload and manage documents for vehicles and drivers.
*   **Authentication:** JWT-based authentication for securing the API.
*   **Pagination:** Support for paginating through lists of resources.
*   **Logging:** Configurable logging using Winston.

## Technologies Used

*   **Node.js:** JavaScript runtime environment.
*   **Express:** Web framework for Node.js.
*   **Sequelize:** Promise-based Node.js ORM for Postgres, MySQL, MariaDB, SQLite and Microsoft SQL Server.
*   **MySQL:** Relational database.
*   **JWT (JSON Web Tokens):** For authentication.
*   **Joi/Celebrate:** For request validation.
*   **Multer:** For handling file uploads.
*   **Winston:** For logging.
*   **ESLint & Prettier:** For code linting and formatting.

## Getting Started

### Prerequisites

*   Node.js (v14 or later)
*   NPM
*   MySQL

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/HIMS-AmbulanceVehicleManagement-API.git
    cd HIMS-AmbulanceVehicleManagement-API
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project and add the following variables. You can use the `.env.example` file as a template.

    ```env
    NODE_ENV=development
    DB_HOST=localhost
    DB_PORT=3307
    DB_NAME=hims
    DB_USERNAME=admin
    DB_PASSWORD=admin
    PORT=8000
    JWT_ACCESS_TOKEN_SECRET=your_jwt_access_token_secret
    JWT_ACCESS_TOKEN_EXPIRES_IN=10m
    JWT_REFRESH_TOKEN_SECRET=your_jwt_refresh_token_secret
    JWT_REFRESH_TOKEN_EXPIRES_IN=10d
    CORS_ALLOWED_ORIGIN=http://localhost:3000
    LOG_DB_QUERY=true
    LOG_LEVEL=info
    ENABLE_MODEL_SYNC=false
    ```

4.  **Run database seeders:**

    To populate the database with initial data, run the following command:

    ```bash
    npx sequelize-cli db:seed:all
    ```

5.  **Start the development server:**

    ```bash
    npm run dev
    ```

    The server will start on the port specified in your `.env` file (default is 8000).

## API Endpoints

The API routes are defined in the `src/routes/v1` directory.

*   `GET /`: Server status.
*   **Booking Routes:** `/api/v1/bookings`
*   **Booking Type Routes:** `/api/v1/booking-types`
*   **Vehicle Routes:** `/api/v1/vehicles`
*   **Vehicle Type Routes:** `/api/v1/vehicle-types`
*   **Driver Routes:** `/api/v1/drivers`
*   **Document Routes:** `/api/v1/documents`

For detailed information on each endpoint, please refer to the route definitions in the `src/routes/v1` directory.

## Folder Structure

```
.
├── seed-data/         # Data for seeding the database
├── seeders/           # Database seeders
├── src/
│   ├── app.js         # Express application setup
│   ├── server.js      # Server entry point
│   ├── config/        # Configuration files
│   ├── controllers/   # Route handlers
│   ├── events/        # Event listeners
│   ├── middlewares/   # Custom middleware
│   ├── models/        # Sequelize models
│   ├── patches/       # Database patches
│   ├── queries/       # Database queries
│   ├── routes/        # API routes
│   ├── services/      # Business logic
│   ├── static/        # Static files and constants
│   └── utils/         # Utility functions
└── uploads/           # Uploaded files
```

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/YourFeature`).
3.  Commit your changes (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/YourFeature`).
5.  Open a pull request.

