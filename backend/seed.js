// Loads data.json into the local "products" database: npm run seed
const mongoose = require('mongoose');
const Product = require('./model/Product');
const data = require('./data.json');

const db = process.env.MONGO_URI || 'mongodb://localhost/products';

mongoose
  .connect(db, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => Product.deleteMany({}))
  .then(() => Product.insertMany(data))
  .then(docs => console.log(`Seeded ${docs.length} products`))
  .then(() => Product.syncIndexes())
  .catch(err => {
    console.log(err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
