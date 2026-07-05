import mongoose, { Document, Schema } from 'mongoose';

export interface IReview {
  _id?: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  category: mongoose.Types.ObjectId;
  subcategory?: mongoose.Types.ObjectId;
  brand: string;
  price: number;
  discountPrice?: number;
  stock: number;
  unit: string;
  images: string[];
  imagePublicIds: string[];
  rating: number;
  reviewCount: number;
  reviews: IReview[];
  isBestSeller: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  isDeleted: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true },
);

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: { type: Schema.Types.ObjectId, ref: 'Category' },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    unit: { type: String, required: true, default: 'piece' },
    images: [{ type: String }],
    imagePublicIds: [{ type: String }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    reviews: [reviewSchema],
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    tags: [{ type: String }],
  },
  { timestamps: true },
);

productSchema.index({ slug: 1 });
productSchema.index({ category: 1, isActive: 1, isDeleted: 1 });
productSchema.index({ brand: 1 });
productSchema.index({ name: 'text', description: 'text', brand: 'text', tags: 'text' });
productSchema.index({ isBestSeller: 1, isNewArrival: 1 });
productSchema.index({ price: 1, discountPrice: 1 });
productSchema.index({ rating: -1 });

export const Product = mongoose.model<IProduct>('Product', productSchema);
