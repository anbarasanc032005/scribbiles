import { PRODUCTS } from '../src/data/catalog.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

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

const Product = mongoose.model('Product', productSchema);

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/scribbiles');
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    const docs = PRODUCTS.map(p => ({
      ...p,
      _id: undefined
    }));
    
    await Product.insertMany(docs);
    console.log(`Seeded ${docs.length} products`);
    
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();