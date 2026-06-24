# CodeVector Internship Project: Premium Product Browser

🚀 **Live Demo:** [https://codevector-internship-project-bnai.onrender.com/](https://codevector-internship-project-bnai.onrender.com/)

![Premium Product Browser Screenshot](screenshot.png)

## Overview
This project is a high-performance backend and responsive frontend designed to let users smoothly browse a massive catalog of ~200,000 products. It specifically implements **Cursor-Based Pagination** using MongoDB, ensuring that when new items are added to the catalog in real-time, the user's feed remains perfectly stable without any missed or duplicated items.

## Key Features
- **Fast Pagination**: Replaces traditional `limit` and `offset` with an optimized cursor-based approach using `_id` and indexing, making pagination lightning-fast regardless of how deep the user browses.
- **Stable Real-time Feed**: Guarantees users won't miss products or see duplicates if products are added/updated while they are browsing.
- **Bulk Database Seeding**: Features an automated script (`seed.js`) to generate and rapidly bulk-insert 200,000 randomized products.
- **Glassmorphism UI**: A sleek, modern frontend built with HTML/CSS and vanilla JavaScript utilizing Intersection Observers for infinite scrolling.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose
- **Frontend:** Vanilla HTML, CSS (Glassmorphism), JavaScript

## Quick Start

### 1. Install Dependencies
Navigate to the `backend` folder and install dependencies:
```bash
cd backend
npm install
```

### 2. Environment Variables
Create a `.env` file in the `backend` folder and add your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<your_username>:<your_password>@cluster.mongodb.net/
```

### 3. Seed the Database
Generate 200,000 products quickly:
```bash
node seed.js
```

### 4. Start the Application
Run the backend and frontend simultaneously:
```bash
npm run dev
```

Visit `http://localhost:5000` in your browser.

## API Endpoints

### `GET /api/products`
Retrieves paginated products. 
- **Query Parameters:**
  - `limit`: Number of items to return (default: 20)
  - `cursor`: The `_id` of the last item received to fetch the next page.
  - `category`: Filter by category (e.g., "Electronics")

## Why Cursor Pagination?
If 50 new products are inserted into the database while a user is on page 1, traditional offset-based pagination (`offset=24`) would shift existing items down, causing the user to see the same items again on page 2. 

Cursor pagination anchors the query to the exact last item seen (`_id: { $lt: cursor }`). New items (which have a newer `_id`) are safely ignored when requesting older data, keeping the user's feed seamless.
