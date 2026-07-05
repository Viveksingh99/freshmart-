import { IProduct } from '../models/Product.model';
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
export declare class ProductService {
    create(data: Partial<IProduct>, files?: Express.Multer.File[]): Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, data: Partial<IProduct>, files?: Express.Multer.File[]): Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    softDelete(id: string): Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getById(id: string): Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getBySlug(slug: string): Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    list(filters: ProductFilters, res: Response): Promise<void>;
    searchSuggestions(query: string, categoryId?: string): Promise<(import("mongoose").FlattenMaps<IProduct> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getRelated(productId: string, categoryId: string): Promise<(import("mongoose").FlattenMaps<IProduct> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    addReview(productId: string, userId: string, userName: string, rating: number, comment: string): Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getHomeSections(): Promise<{
        bestSellers: (import("mongoose").FlattenMaps<IProduct> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        newArrivals: (import("mongoose").FlattenMaps<IProduct> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        trending: (import("mongoose").FlattenMaps<IProduct> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        discounted: (import("mongoose").FlattenMaps<IProduct> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    getEffectivePrice(price: number, discountPrice?: number): number;
}
export declare const productService: ProductService;
export {};
//# sourceMappingURL=product.service.d.ts.map