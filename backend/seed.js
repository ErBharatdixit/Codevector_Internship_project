require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const TOTAL_PRODUCTS = 200000;
const BATCH_SIZE = 10000;

const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Toys', 'Sports', 'Beauty', 'Automotive'];
const adjectives = ['Amazing', 'Sleek', 'Durable', 'Portable', 'Wireless', 'Smart', 'Eco-friendly', 'Premium', 'Basic'];
const nouns = ['Widget', 'Device', 'Gadget', 'Tool', 'Machine', 'Accessory', 'Kit', 'Bundle'];

// Helper to generate a random product
function generateRandomProduct() {
  const category = categories[Math.floor(Math.random() * categories.length)];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const name = `${adjective} ${noun} ${Math.floor(Math.random() * 1000)}`;
  const price = parseFloat((Math.random() * 1000 + 5).toFixed(2)); // Price between 5 and 1005

  return { name, category, price };
}

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected.');

    console.log('Clearing existing products...');
    await Product.deleteMany({});
    console.log('Cleared.');

    console.log(`Starting to seed ${TOTAL_PRODUCTS} products in batches of ${BATCH_SIZE}...`);
    
    const startTime = Date.now();

    for (let i = 0; i < TOTAL_PRODUCTS; i += BATCH_SIZE) {
      const batch = [];
      for (let j = 0; j < BATCH_SIZE && (i + j) < TOTAL_PRODUCTS; j++) {
        batch.push(generateRandomProduct());
      }
      
      await Product.insertMany(batch);
      console.log(`Inserted batch ${i / BATCH_SIZE + 1} of ${Math.ceil(TOTAL_PRODUCTS / BATCH_SIZE)}`);
    }

    const duration = (Date.now() - startTime) / 1000;
    console.log(`Successfully seeded ${TOTAL_PRODUCTS} products in ${duration} seconds.`);

  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
}

seed();
