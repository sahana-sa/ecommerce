# Ecommerce Application

This is a full-stack e-commerce application built with React for the frontend and Node.js with MongoDB for the backend.

## Project Structure

The project is organized into two main directories: `frontend` and `backend`.

### Frontend

The frontend is a React application that provides the user interface for the e-commerce platform. It includes:

- **Components**: Reusable UI components such as Header, Footer, ProductCard, and Cart.
- **Pages**: Different pages of the application including Home, Product, CartPage, and Checkout.
- **Hooks**: Custom hooks like `useCart` for managing cart state.
- **Contexts**: Context API for managing global state, specifically for the cart.
- **Services**: API service for making requests to the backend.
- **Styles**: CSS styles for the application.

### Backend

The backend is built with Node.js and Express, and it handles the server-side logic and database interactions. It includes:

- **Controllers**: Functions for handling requests related to authentication, products, and orders.
- **Models**: Mongoose models for User, Product, and Order schemas.
- **Routes**: API routes for authentication, products, and orders.
- **Middleware**: Authentication middleware for protecting routes.
- **Utils**: Utility functions for logging and other purposes.

## Setup Instructions

### Prerequisites

- Node.js and npm installed on your machine.
- MongoDB installed or access to a MongoDB database.

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd ecommerce-app
   ```

2. Install dependencies for the backend:
   ```
   cd backend
   npm install
   ```

3. Install dependencies for the frontend:
   ```
   cd ../frontend
   npm install
   ```

### Environment Variables

Create a `.env` file in the `backend` directory based on the `.env.example` file provided. Make sure to set the necessary environment variables for your MongoDB connection.

### Running the Application

1. Start the backend server:
   ```
   cd backend
   npm start
   ```

2. Start the frontend application:
   ```
   cd ../frontend
   npm start
   ```

The frontend application will be available at `http://localhost:3000` and the backend API will be running on `http://localhost:5000`.

## Usage Guidelines

- Users can browse products, add them to their cart, and proceed to checkout.
- Admin functionalities can be added for managing products and orders.
- Ensure to handle authentication for user accounts.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features you would like to add.

## License

This project is licensed under the MIT License.