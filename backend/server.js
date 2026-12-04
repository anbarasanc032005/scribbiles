import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Scribbiles Backend is Running Successfully!');
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/scribbiles';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  shortCategory: String,
  category: { type: String, required: true },
  collectionSlug: String,
  collectionTag: String,
  modelType: String,
  botanicalTheme: String,
  badge: String,
  badgeTone: String,
  price: { type: Number, required: true },
  originalPrice: Number,
  stock: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  botanicals: [String],
  isNew: { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  batchLabel: String,
  shortDesc: String,
  description: String,
  images: [String],
  finishes: [{
    id: String,
    label: String,
    fullLabel: String,
    swatchClass: String
  }],
  lengths: [{
    id: String,
    label: String,
    shortLabel: String,
    fullLabel: String
  }]
}, { timestamps: true });

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: String,
  password: String,
  isAdmin: { type: Boolean, default: false },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  bag: [{
    productId: String,
    quantity: Number,
    finish: String,
    length: String
  }],
  orders: [{
    orderId: String,
    items: Array,
    total: Number,
    status: String,
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  userEmail: String,
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number,
    finish: String,
    length: String
  }],
  subtotal: Number,
  tax: Number,
  shipping: Number,
  total: Number,
  status: { type: String, default: 'pending' },
  shippingAddress: {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    pincode: String
  },
  paymentMethod: String,
  paymentStatus: { type: String, default: 'pending' }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
const User = mongoose.model('User', userSchema);
const Order = mongoose.model('Order', orderSchema);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/products', async (req, res) => {
  try {
    const { category, collection, search, limit, sort } = req.query;
    const query = {};
    
    if (category && category !== 'all') query.category = category;
    if (collection) query.collectionSlug = collection;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { shortDesc: { $regex: search, $options: 'i' } },
        { botanicals: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    let productsQuery = Product.find(query);
    
    if (sort === 'price-asc') productsQuery = productsQuery.sort({ price: 1 });
    else if (sort === 'price-desc') productsQuery = productsQuery.sort({ price: -1 });
    else if (sort === 'newest') productsQuery = productsQuery.sort({ createdAt: -1 });
    else if (sort === 'popular') productsQuery = productsQuery.sort({ reviewsCount: -1 });
    
    if (limit) productsQuery = productsQuery.limit(parseInt(limit));
    
    const products = await productsQuery.exec();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ id: req.params.id });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/users/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email }).populate('wishlist');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/users/:email', async (req, res) => {
  try {
    const user = await User.findOneAndUpdate({ email: req.params.email }, req.body, { new: true });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const { email, status } = req.query;
    const query = {};
    if (email) query.userEmail = email;
    if (status) query.status = status;
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/orders/:orderId', async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate({ orderId: req.params.orderId }, req.body, { new: true });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
