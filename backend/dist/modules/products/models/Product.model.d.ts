import mongoose, { Document } from 'mongoose';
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
export declare const Product: mongoose.Model<IProduct, {}, {}, {}, mongoose.Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Product.model.d.ts.map