# Subscription Tracker API

A production-ready Node.js backend for managing and tracking third-party subscriptions. This API handles automated renewal date calculations and status management.

##  Key Features
* **User Authentication**: JWT-based sign-up and sign-in.
* **Subscription Management**: Complete CRUD logic for tracking services like Netflix, Spotify, and more.
* **Automated Date Logic**: Custom Mongoose middleware to calculate `renewalDate` based on `startDate` and `frequency` (daily, weekly, monthly, yearly).
* **Intelligent Status Tracking**: Automatic status updates to `expired` when renewal dates are passed.
* **Robust Error Handling**: Centralized middleware to handle Mongoose validation, CastErrors, and Duplicate keys.

## Tech Stack
* **Backend**: Node.js, Express.js
* **Database**: MongoDB with Mongoose ODM
* **Security**: JSON Web Tokens (JWT), Bcrypt for password hashing

## API Endpoints

### Authentication
- `POST /api/v1/auth/sign-up` - Create a new account
- `POST /api/v1/auth/sign-in` - Login and receive Bearer Token

### Subscriptions
- `POST /api/v1/subscriptions` - Create a subscription (requires Auth)
- `GET /api/v1/subscriptions/user/:id` - List all subscriptions for a specific user
- `GET /api/v1/subscriptions/:id` - Get details of a single subscription

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd subscription_tracker
2. **Install dependencies**


npm install
3. **Configure Environment Variables Create a .env file in the root directory:**

Code snippet
PORT=5500
NODE_ENV=development
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1d



4. **Run the applicaton**
    npm run dev
    