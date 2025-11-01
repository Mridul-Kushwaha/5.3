const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/catalogDB');

const variantSchema = new mongoose.Schema({
  size: mongoose.Schema.Types.Mixed,
  color: String,
  quantity: Number,
  attributes: mongoose.Schema.Types.Mixed
});

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  variants: [variantSchema]
});

const Product = mongoose.model('Product', productSchema);

app.post('/products', async (req, res) => {
  const product = new Product(req.body);
  const saved = await product.save();
  res.json(saved);
});

app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

app.delete('/products/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted successfully' });
});

app.listen(3000);
