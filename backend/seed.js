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

const products = [
  {
    id: 'petal-dewdrop-pendant',
    name: 'Petal & Dewdrop Pendant',
    shortCategory: 'Necklaces',
    category: 'necklaces',
    collectionSlug: 'crystalline-dewdrop',
    collectionTag: 'Crystalline Droplet',
    modelType: 'pendant',
    botanicalTheme: 'forget-me-not',
    badge: 'Best Seller',
    badgeTone: 'secondary',
    price: 2499,
    originalPrice: 2999,
    stock: 4,
    rating: 4.9,
    reviewsCount: 128,
    botanicals: ['Forget-Me-Nots', '24K Gold Flakes'],
    isNew: true,
    isBestseller: true,
    batchLabel: 'Only 4 left in Batch #18',
    shortDesc: 'Pressed forget-me-not petals suspended in optical resin',
    description: 'Hand-poured crystal resin droplets suspended on invisible illusion filament, catching light like pure morning dewdrops on skin.',
    images: ['/images/petal-dewdrop-pendant.jpg', '/images/cascade-necklace.png', '/images/triple-tier-collar.png', '/images/atelier-gift-box.png'],
    finishes: [
      { id: '18k-gold', label: '18K Gold', fullLabel: '18K Gold Plated', swatchClass: 'bg-tertiary-fixed' },
      { id: 'rose-gold', label: 'Rose Gold', fullLabel: 'Rose Gold', swatchClass: 'bg-primary-container' },
      { id: 'silver-925', label: 'Silver 925', fullLabel: 'Sterling Silver 925', swatchClass: 'bg-surface-dim' }
    ],
    lengths: [
      { id: '16', label: '16" Choker', shortLabel: '16" (Choker)', fullLabel: '16 inches' },
      { id: '18', label: '18" Standard', shortLabel: '18" (Standard)', fullLabel: '18 inches' },
      { id: '20', label: '20" Layering', shortLabel: '20" (Long)', fullLabel: '20 inches' }
    ]
  },
  {
    id: 'ethereal-dewdrop-dangler',
    name: 'Ethereal Dewdrop Earring',
    shortCategory: 'Earrings',
    category: 'earrings',
    collectionSlug: 'crystalline-dewdrop',
    collectionTag: 'Crystalline Droplet',
    modelType: 'earrings',
    botanicalTheme: 'babys-breath',
    badge: 'Best Seller',
    badgeTone: 'secondary',
    price: 2899,
    originalPrice: 3499,
    stock: 6,
    rating: 4.9,
    reviewsCount: 142,
    botanicals: ["Baby's Breath", '24K Gold Flakes'],
    isNew: false,
    isBestseller: true,
    batchLabel: 'Only 6 left in Batch #21',
    shortDesc: 'Handcrafted with invisible wire & crystalline droplets',
    description: 'Feather-light suspended waterdrop earrings sculpted from optical UV-stable resin with delicate botanical micro-inclusions.',
    images: ['/images/ethereal-dangler.png', '/images/azure-chandelier.png', '/images/cascade-necklace.png', '/images/atelier-gift-box.png'],
    finishes: [
      { id: '18k-gold', label: '18K Gold', fullLabel: '18K Gold Plated', swatchClass: 'bg-tertiary-fixed' },
      { id: 'rose-gold', label: 'Rose Gold', fullLabel: 'Rose Gold', swatchClass: 'bg-primary-container' },
      { id: 'silver-925', label: 'Silver 925', fullLabel: 'Sterling Silver 925', swatchClass: 'bg-surface-dim' }
    ],
    lengths: [
      { id: '16', label: 'Petite 1.5"', shortLabel: '1.5" (Petite)', fullLabel: '1.5 inches Drop' },
      { id: '18', label: 'Classic 2.2"', shortLabel: '2.2" (Classic)', fullLabel: '2.2 inches Drop' },
      { id: '20', label: 'Statement 3"', shortLabel: '3.0" (Statement)', fullLabel: '3.0 inches Drop' }
    ]
  },
  {
    id: 'dewdrop-illusion-web-necklace',
    name: 'Dewdrop Illusion Bib Necklace',
    shortCategory: 'Necklaces',
    category: 'necklaces',
    collectionSlug: 'crystalline-dewdrop',
    collectionTag: 'Web Collar',
    modelType: 'necklace',
    botanicalTheme: 'forget-me-not',
    badge: 'Masterpiece',
    badgeTone: 'primary',
    price: 4499,
    originalPrice: 5200,
    stock: 2,
    rating: 5.0,
    reviewsCount: 88,
    botanicals: ['Forget-Me-Nots', '24K Gold Flakes'],
    isNew: true,
    isBestseller: true,
    batchLabel: 'Only 2 left in Batch #12',
    shortDesc: 'Intricate web collar of suspended liquid glass droplets',
    description: 'Our signature couture bib necklace featuring hand-poured crystal resin droplets arranged in an airy multi-strand web collar.',
    images: ['/images/hero-bib-necklace.png', '/images/cascade-necklace.png', '/images/triple-tier-collar.png', '/images/atelier-gift-box.png'],
    finishes: [
      { id: '18k-gold', label: '18K Gold', fullLabel: '18K Gold Plated', swatchClass: 'bg-tertiary-fixed' },
      { id: 'rose-gold', label: 'Rose Gold', fullLabel: 'Rose Gold', swatchClass: 'bg-primary-container' },
      { id: 'silver-925', label: 'Silver 925', fullLabel: 'Sterling Silver 925', swatchClass: 'bg-surface-dim' }
    ],
    lengths: [
      { id: '16', label: '16" Choker', shortLabel: '16" (Choker)', fullLabel: '16 inches' },
      { id: '18', label: '18" Standard', shortLabel: '18" (Standard)', fullLabel: '18 inches' },
      { id: '20', label: '20" Layering', shortLabel: '20" (Long)', fullLabel: '20 inches' }
    ]
  },
  {
    id: 'meadow-whisper-bangle',
    name: 'Meadow Whisper Bangle',
    shortCategory: 'Bracelets',
    category: 'bracelets',
    collectionSlug: 'pressed-meadow',
    collectionTag: 'Botanical Cuff',
    modelType: 'bangle',
    botanicalTheme: 'babys-breath',
    badge: 'Rare Drop',
    badgeTone: 'primary-container',
    price: 3199,
    originalPrice: 3699,
    stock: 5,
    rating: 4.9,
    reviewsCount: 116,
    botanicals: ["Baby's Breath", 'Wild Fern', '24K Gold Flakes'],
    isNew: false,
    isBestseller: true,
    batchLabel: 'Only 5 left in Batch #19',
    shortDesc: "Curved crystal resin bangle with baby's breath & gold",
    description: "Hand-sanded crystal-clear resin bangle encapsulating delicate meadow baby's breath blossoms and 24K gold leaf flecks.",
    images: ['/images/meadow-whisper-bangle.jpg', '/images/triple-tier-collar.png', '/images/atelier-gift-box.png', '/images/petal-dewdrop-pendant.jpg'],
    finishes: [
      { id: '18k-gold', label: '18K Gold', fullLabel: '18K Gold Plated', swatchClass: 'bg-tertiary-fixed' },
      { id: 'rose-gold', label: 'Rose Gold', fullLabel: 'Rose Gold', swatchClass: 'bg-primary-container' },
      { id: 'silver-925', label: 'Silver 925', fullLabel: 'Sterling Silver 925', swatchClass: 'bg-surface-dim' }
    ],
    lengths: [
      { id: '2.2', label: 'Small (2.2)', shortLabel: 'Small (2.2)', fullLabel: 'Small (2.2)' },
      { id: '2.4', label: 'Medium (2.4)', shortLabel: 'Medium (2.4)', fullLabel: 'Medium (2.4)' },
      { id: '2.6', label: 'Large (2.6)', shortLabel: 'Large (2.6)', fullLabel: 'Large (2.6)' }
    ]
  },
  {
    id: 'floating-waterdrop-choker',
    name: 'Floating Waterdrop Choker',
    shortCategory: 'Necklaces',
    category: 'necklaces',
    collectionSlug: 'crystalline-dewdrop',
    collectionTag: 'Invisible Strand',
    modelType: 'necklace',
    botanicalTheme: 'babys-breath',
    badge: 'Pure Glass',
    badgeTone: 'surface',
    price: 2950,
    originalPrice: 3399,
    stock: 7,
    rating: 4.9,
    reviewsCount: 74,
    botanicals: ["Baby's Breath", 'Forget-Me-Nots'],
    isNew: true,
    isBestseller: false,
    batchLabel: 'Only 7 left in Batch #22',
    shortDesc: 'Single strand droplet cascade on clear filament',
    description: 'A minimalist single-strand choker where hand-cured resin beads appear to float effortlessly against the collarbone.',
    images: ['/images/cascade-necklace.png', '/images/hero-bib-necklace.png', '/images/petal-dewdrop-pendant.jpg', '/images/atelier-gift-box.png'],
    finishes: [
      { id: '18k-gold', label: '18K Gold', fullLabel: '18K Gold Plated', swatchClass: 'bg-tertiary-fixed' },
      { id: 'rose-gold', label: 'Rose Gold', fullLabel: 'Rose Gold', swatchClass: 'bg-primary-container' },
      { id: 'silver-925', label: 'Silver 925', fullLabel: 'Sterling Silver 925', swatchClass: 'bg-surface-dim' }
    ],
    lengths: [
      { id: '16', label: '16" Choker', shortLabel: '16" (Choker)', fullLabel: '16 inches' },
      { id: '18', label: '18" Standard', shortLabel: '18" (Standard)', fullLabel: '18 inches' },
      { id: '20', label: '20" Layering', shortLabel: '20" (Long)', fullLabel: '20 inches' }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/scribbiles');
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
    
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();