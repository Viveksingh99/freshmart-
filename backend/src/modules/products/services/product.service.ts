import { Product, IProduct } from '../models/Product.model';
import { AppError, slugify, paginatedResponse, getEffectivePrice } from '../../../utils/helpers';
import { uploadToCloudinary, deleteFromCloudinary } from '../../../config/cloudinary';
import { Response } from 'express';

interface ProductFilters {
  category?: string;
  subcategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export class ProductService {
  async create(data: Partial<IProduct>, files?: Express.Multer.File[]) {
    const slug = slugify(data.name!);
    const existing = await Product.findOne({ slug });
    if (existing) throw new AppError('Product with this name already exists', 409);

    const images: string[] = [];
    const imagePublicIds: string[] = [];

    if (files?.length) {
      for (const file of files) {
        const result = await uploadToCloudinary(file);
        images.push(result.url);
        imagePublicIds.push(result.publicId);
      }
    }

    return Product.create({ ...data, slug, images, imagePublicIds });
  }

  async update(id: string, data: Partial<IProduct>, files?: Express.Multer.File[]) {
    const product = await Product.findOne({ _id: id, isDeleted: false });
    if (!product) throw new AppError('Product not found', 404);

    if (data.name && data.name !== product.name) {
      data.slug = slugify(data.name);
    }

    if (files?.length) {
      for (const file of files) {
        const result = await uploadToCloudinary(file);
        product.images.push(result.url);
        product.imagePublicIds.push(result.publicId);
      }
    }

    Object.assign(product, data);
    return product.save();
  }

  async softDelete(id: string) {
    const product = await Product.findByIdAndUpdate(
      id,
      { isDeleted: true, isActive: false },
      { new: true },
    );
    if (!product) throw new AppError('Product not found', 404);
    return product;
  }

  async getById(id: string) {
    const product = await Product.findOne({ _id: id, isDeleted: false, isActive: true })
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug');
    if (!product) throw new AppError('Product not found', 404);
    return product;
  }

  async getBySlug(slug: string) {
    const product = await Product.findOne({ slug, isDeleted: false, isActive: true })
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug');
    if (!product) throw new AppError('Product not found', 404);
    return product;
  }

  async list(filters: ProductFilters, res: Response) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = { isDeleted: false, isActive: true };

    if (filters.category) query.category = filters.category;
    if (filters.subcategory) query.subcategory = filters.subcategory;
    if (filters.brand) query.brand = new RegExp(filters.brand, 'i');
    if (filters.isBestSeller) query.isBestSeller = true;
    if (filters.isNewArrival) query.isNewArrival = true;
    if (filters.inStock) query.stock = { $gt: 0 };

    if (filters.minPrice || filters.maxPrice) {
      query.$or = [
        { discountPrice: { $gte: filters.minPrice || 0, $lte: filters.maxPrice || Infinity } },
        {
          discountPrice: { $exists: false },
          price: { $gte: filters.minPrice || 0, $lte: filters.maxPrice || Infinity },
        },
      ];
    }

    if (filters.rating) query.rating = { $gte: filters.rating };

    if (filters.search) {
      query.$text = { $search: filters.search };
    }

    let sort: Record<string, 1 | -1 | { $meta: string }> = { createdAt: -1 };
    switch (filters.sort) {
      case 'price_asc':
        sort = { discountPrice: 1, price: 1 };
        break;
      case 'price_desc':
        sort = { discountPrice: -1, price: -1 };
        break;
      case 'rating':
        sort = { rating: -1 };
        break;
      case 'name':
        sort = { name: 1 };
        break;
      case 'relevance':
        if (filters.search) sort = { score: { $meta: 'textScore' } };
        break;
    }

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(query),
    ]);

    paginatedResponse(res, products, total, page, limit);
  }

  async searchSuggestions(query: string, categoryId?: string) {
    const filter: Record<string, unknown> = {
      isDeleted: false,
      isActive: true,
      $or: [
        { name: new RegExp(query, 'i') },
        { brand: new RegExp(query, 'i') },
        { tags: new RegExp(query, 'i') },
      ],
    };
    if (categoryId) filter.category = categoryId;

    return Product.find(filter)
      .select('name slug brand images price discountPrice category')
      .populate('category', 'name slug')
      .limit(10)
      .lean();
  }

  async getRelated(productId: string, categoryId: string) {
    return Product.find({
      _id: { $ne: productId },
      category: categoryId,
      isDeleted: false,
      isActive: true,
    })
      .limit(8)
      .lean();
  }

  async addReview(productId: string, userId: string, userName: string, rating: number, comment: string) {
    const product = await Product.findById(productId);
    if (!product) throw new AppError('Product not found', 404);

    const existingReview = product.reviews.find((r) => r.user.toString() === userId);
    if (existingReview) throw new AppError('You have already reviewed this product', 409);

    product.reviews.push({ user: userId as unknown as import('mongoose').Types.ObjectId, userName, rating, comment, createdAt: new Date() });

    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.rating = Math.round((totalRating / product.reviews.length) * 10) / 10;
    product.reviewCount = product.reviews.length;

    return product.save();
  }

  async getHomeSections() {
    const [bestSellers, newArrivals, trending, discounted] = await Promise.all([
      Product.find({ isBestSeller: true, isDeleted: false, isActive: true }).limit(12).lean(),
      Product.find({ isNewArrival: true, isDeleted: false, isActive: true }).limit(12).lean(),
      Product.find({ isDeleted: false, isActive: true }).sort({ rating: -1 }).limit(12).lean(),
      Product.find({
        isDeleted: false,
        isActive: true,
        discountPrice: { $exists: true, $gt: 0 },
      })
        .limit(12)
        .lean(),
    ]);

    return { bestSellers, newArrivals, trending, discounted };
  }

  getEffectivePrice(price: number, discountPrice?: number) {
    return getEffectivePrice(price, discountPrice);
  }
}

export const productService = new ProductService();
