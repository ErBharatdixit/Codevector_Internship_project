const Product = require('../models/Product');

// @desc    Get all products with cursor-based pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const cursor = req.query.cursor; // The _id of the last product seen
    const category = req.query.category;

    // Build the query
    const query = {};

    // Filter by category if provided
    if (category) {
      query.category = category;
    }

    // If cursor is provided, we want products created *before* the cursor product
    // Since we sort by _id descending (newest first), "before" means _id < cursor
    if (cursor) {
      query._id = { $lt: cursor };
    }

    // Fetch products
    const products = await Product.find(query)
      .sort({ _id: -1 }) // Newest first
      .limit(limit + 1) // Fetch one extra to determine if there is a next page
      .lean(); // Lean for faster read-only queries

    // Check if we have more results than the limit
    const hasNextPage = products.length > limit;
    
    // If we fetched an extra item, remove it from the results returned to the client
    const results = hasNextPage ? products.slice(0, -1) : products;
    
    // Determine the next cursor
    const nextCursor = hasNextPage ? results[results.length - 1]._id : null;

    res.json({
      data: results,
      nextCursor
    });

  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  getProducts
};
