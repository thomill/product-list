
# Product List Application

This is a full-stack web application built using React, Java, Spring Boot and Postgres. It allows a user to view and interact with a list of products stored in Postgres DB via a Spring Boot API in the React Frontend Web Page.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Routes](#api-routes)
- [Example Requests with Postman](#example-requests-with-postman)
- [Folder Structure](#folder-structure)
- [Technologies Used](#technologies-used)

## Installation

1. **Th project contains two components:**

   ```bash
   products-ui (Frontend React application)
   products-api (Backend SpringBoot application)
   ```

2. **Navigate to Frontend folder:**

   ```bash
   cd products-ui
   npm install
   ```

## Usage

1. **Start the Spring Boot application (Requires postgres):**

   ```bash
   Open the "products-api" folder in Intellij as a new Gradle Project
   Make sure to have the Java 17 as your project JDK version
   Modify application.properties with the details for your PostGres (jdbcurl, username, password)
   Start the Springboot application after building the application
   ```

   The backend server will run on http://localhost:8080.

2. **Start the React App:**

   ```bash
   npm run dev
   ```

   The React app will run on http://localhost:5173.

3. **Access the App:**

   Open your web browser and navigate to http://localhost:5173 to interact with the React app.

## API Routes

The following API routes are available:

- **GET /api/products**: Fetch all products.
- **POST /api/products**: Create a new product.

## Example Requests with Postman

1. **Fetch All Products**:
   - Method: GET
   - URL: http://localhost:8080/api/products


2. **Create a New Product**:
   - Method: POST
   - URL: http://localhost:8080/api/products
   - Body:  { "productName": "sampleName" }


## Folder Structure

The project is organized into two main folders:

- **products-ui**: Contains the React frontend code.
- **products-api**: Contains the Spring Boot application code.

## Technologies Used

- Frontend: React
- Backend: Spring Boot, Java
- Database: Postgres

