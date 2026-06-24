# CodeVector Internship Task - Product Browser

This project implements the backend task using Node.js, Express, and MongoDB.

## What I Chose and Why
- **Backend Framework**: Node.js with Express. It's fast, lightweight, and perfect for building simple REST APIs quickly.
- **Database**: MongoDB (via Mongoose). MongoDB's flexible schema is great for rapid development, and its `_id` field natively encodes creation timestamps.
- **Pagination Strategy**: I used **cursor-based pagination** based on the `_id` field.
  - *Why not offset-based (LIMIT/OFFSET)?* Offset pagination becomes extremely slow on large datasets because the database still has to scan through all previous rows. More importantly, if new products are inserted while a user is paginating, the offsets shift, causing the user to see duplicate items or miss items.
  - *Why cursor-based?* By remembering the `_id` of the last seen product and querying for products with an `_id` less than that (since we sort newest first), the pagination is incredibly fast and stable even if 50 new products are inserted concurrently.
- **Filtering & Performance**: I added a compound index `{ category: 1, _id: -1 }`. This ensures that even when filtering by a specific category, the database can rapidly fetch and sort the results without doing a full collection scan.

## How to Run Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Database**
   Open the `.env` file and replace the `MONGODB_URI` with your own valid MongoDB connection string (e.g., from MongoDB Atlas).

3. **Seed the Database**
   Run the seeding script to generate 200,000 products. This script uses `insertMany` in batches of 10,000 to complete the insertion in just a few seconds.
   ```bash
   node seed.js
   ```

4. **Start the Server**
   ```bash
   node server.js
   ```

5. **View the UI**
   Open your browser and navigate to `http://localhost:5000/`. You will see a fast, infinite-scrolling UI that fetches products via the API.

## What I'd Improve with More Time
- **Validation**: Add robust validation (e.g., using Joi or Zod) to API endpoints to ensure parameters like `limit` and `cursor` are safe and correctly formatted.
- **Error Handling**: Implement a global error handling middleware in Express for better logging and consistent error responses.
- **Testing**: Write automated tests using Jest and Supertest to verify the pagination logic and ensure no duplicates/misses occur during concurrent writes.
- **Caching**: For a read-heavy application, I would implement Redis to cache the initial page loads or popular categories, invalidating the cache when new products are added.

## How I Used AI
- I used AI to generate the boilerplate Express setup and the `seed.js` script to quickly insert 200,000 realistic-looking products using batched `insertMany`.
- I also used AI to design the Vanilla HTML/CSS frontend to make it look clean and modern with an IntersectionObserver for infinite scrolling.
- AI helped quickly format this README and outline the architectural decisions clearly.
