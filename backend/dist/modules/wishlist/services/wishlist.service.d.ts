export declare class WishlistService {
    getWishlist(userId: string): Promise<import("mongoose").Document<unknown, {}, import("../models/Wishlist.model").IWishlist, {}, {}> & import("../models/Wishlist.model").IWishlist & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    addProduct(userId: string, productId: string): Promise<import("mongoose").Document<unknown, {}, import("../models/Wishlist.model").IWishlist, {}, {}> & import("../models/Wishlist.model").IWishlist & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    removeProduct(userId: string, productId: string): Promise<import("mongoose").Document<unknown, {}, import("../models/Wishlist.model").IWishlist, {}, {}> & import("../models/Wishlist.model").IWishlist & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    moveToCart(userId: string, productId: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../../cart/models/Cart.model").ICartItem[];
        savedForLater: import("../../cart/models/Cart.model").ICartItem[];
        coupon: {
            code: string;
            discountType: "fixed" | "percentage";
            discountValue: number;
        } | null;
        summary: {
            subtotal: number;
            discount: number;
            deliveryCharge: number;
            tax: number;
            total: number;
            itemCount: number;
        };
    }>;
}
export declare const wishlistService: WishlistService;
//# sourceMappingURL=wishlist.service.d.ts.map