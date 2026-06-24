require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

async function insertNewProducts() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected. Inserting 50 new products...');

    const newProducts = [];
    for (let i = 0; i < 50; i++) {
      newProducts.push({
        name: `Newly Added Product ${Date.now()}-${i}`,
        category: 'Electronics',
        price: Math.floor(Math.random() * 100) + 10
      });
    }

    await Product.insertMany(newProducts);
    console.log('Successfully inserted 50 new products!');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

insertNewProducts();
