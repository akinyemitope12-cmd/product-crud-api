# Product CRUD API

A RESTful Product CRUD API built with **Node.js** and **Express.js**, using in-memory storage.

## Features

- Create a product
- Get all products
- Get a product by ID
- Update a product
- Delete a product

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## Installation

1. Clone this repository.
2. Install dependencies:

   `npm install`

3. Start the server:

   `node server.js`

The server runs on port 3001.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get a product by ID |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Storage

Products are stored in memory using a JavaScript array. Data is cleared when the server restarts.
## Testing with Postman

Start the server:

`node server.js`

Base URL: `http://localhost:3001`

### 1. Create a product
- Method: POST
- URL: `/products`
- Body → raw → JSON:

```json
{
  "name": "Laptop",
  "price": 250000
}
```

### 2. Get all products
- Method: GET
- URL: `/products`

### 3. Get a product by ID
- Method: GET
- URL: `/products/PRODUCT_ID`

Replace `PRODUCT_ID` with the ID returned when creating a product.

### 4. Update a product
- Method: PUT
- URL: `/products/PRODUCT_ID`
- Body → raw → JSON:

```json
{
  "name": "Updated Laptop",
  "price": 300000
}
```

### 5. Delete a product
- Method: DELETE
- URL: `/products/PRODUCT_ID`

Replace `PRODUCT_ID` with the actual product ID.

Send each request using Postman and check the response.