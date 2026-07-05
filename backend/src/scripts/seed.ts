import mongoose from 'mongoose';
import { connectDB } from '../config/database';
import { User } from '../modules/users/models/User.model';
import { Category } from '../modules/categories/models/Category.model';
import { Product } from '../modules/products/models/Product.model';
import { Coupon } from '../modules/coupons/models/Coupon.model';
import { slugify } from '../utils/helpers';

const categories = [
  { name: 'Fruits', description: 'Fresh fruits', sortOrder: 1 },
  { name: 'Vegetables', description: 'Fresh vegetables', sortOrder: 2 },
  { name: 'Dairy', description: 'Milk, cheese & more', sortOrder: 3 },
  { name: 'Snacks', description: 'Chips, biscuits & more', sortOrder: 4 },
  { name: 'Beverages', description: 'Juices, soft drinks & more', sortOrder: 5 },
  { name: 'Personal Care', description: 'Health & beauty products', sortOrder: 6 },
  { name: 'Household', description: 'Cleaning & home essentials', sortOrder: 7 },
  { name: 'Bakery', description: 'Bread, cakes & more', sortOrder: 8 },
  { name: 'Frozen Foods', description: 'Frozen meals & ingredients', sortOrder: 9 },
];

const sampleProducts = [
  { name: 'Fresh Apple - Shimla', brand: 'FarmFresh', price: 180, discountPrice: 149, stock: 100, unit: 'kg', isBestSeller: true },
  { name: 'Organic Bananas', brand: 'NatureBest', price: 60, discountPrice: 49, stock: 150, unit: 'dozen', isBestSeller: true },
  { name: 'Fresh Tomatoes', brand: 'FarmFresh', price: 40, stock: 200, unit: 'kg', isNewArrival: true },
  { name: 'Potatoes - Premium', brand: 'FarmFresh', price: 35, stock: 300, unit: 'kg' },
  { name: 'Amul Taaza Milk', brand: 'Amul', price: 56, stock: 100, unit: 'litre', isBestSeller: true },
  { name: 'Britannia Good Day Cookies', brand: 'Britannia', price: 30, discountPrice: 25, stock: 80, unit: 'pack' },
  { name: 'Maggi 2-Minute Noodles', brand: 'Maggi', price: 14, stock: 500, unit: 'pack', isBestSeller: true },
  { name: 'Coca Cola 750ml', brand: 'Coca Cola', price: 40, discountPrice: 35, stock: 120, unit: 'bottle' },
  { name: 'Dove Soap', brand: 'Dove', price: 55, stock: 60, unit: 'piece' },
  { name: 'Surf Excel Detergent', brand: 'Surf Excel', price: 220, discountPrice: 199, stock: 40, unit: 'kg' },
  { name: 'Britannia Bread', brand: 'Britannia', price: 45, stock: 50, unit: 'pack', isNewArrival: true },
  { name: 'McCain French Fries', brand: 'McCain', price: 120, discountPrice: 99, stock: 30, unit: 'pack' },
];

const seed = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Coupon.deleteMany({}),
  ]);

  console.log('Creating admin user...');
  await User.create({
    name: 'Admin User',
    email: 'admin@freshmart.com',
    password: 'admin123',
    role: 'admin',
    isEmailVerified: true,
    phone: '9876543210',
  });

  console.log('Creating demo user...');
  await User.create({
    name: 'Demo User',
    email: 'demo@freshmart.com',
    password: 'demo123',
    role: 'user',
    isEmailVerified: true,
    phone: '9876543211',
  });

  console.log('Creating categories...');
  const createdCategories = await Category.insertMany(
    categories.map((cat) => ({ ...cat, slug: slugify(cat.name), isActive: true })),
  );

  console.log('Creating products...');
  const products = sampleProducts.map((product, index) => ({
    ...product,
    slug: slugify(product.name),
    description: `High quality ${product.name.toLowerCase()} sourced from trusted suppliers. Fresh and delivered to your doorstep.`,
    category: createdCategories[index % createdCategories.length]._id,
    images: [`https://picsum.photos/seed/${slugify(product.name)}/400/400`],
    imagePublicIds: [],
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
    reviewCount: Math.floor(Math.random() * 50),
    isActive: true,
    isDeleted: false,
    tags: [product.brand.toLowerCase(), product.name.split(' ')[0].toLowerCase()],
  }));

  await Product.insertMany(products);

  console.log('Creating coupons...');
  await Coupon.insertMany([
    {
      code: 'FRESH10',
      description: '10% off on orders above ₹200',
      discountType: 'percentage',
      discountValue: 10,
      minOrderAmount: 200,
      maxDiscount: 100,
      usageLimit: 1000,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      isActive: true,
    },
    {
      code: 'SAVE50',
      description: 'Flat ₹50 off on orders above ₹500',
      discountType: 'fixed',
      discountValue: 50,
      minOrderAmount: 500,
      usageLimit: 500,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      isActive: true,
    },
  ]);

  console.log('Seed completed successfully!');
  console.log('Admin: admin@freshmart.com / admin123');
  console.log('User: demo@freshmart.com / demo123');

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
