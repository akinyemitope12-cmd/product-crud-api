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