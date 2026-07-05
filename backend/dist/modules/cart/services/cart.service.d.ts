export declare class CartService {
    getCart(userId: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    addItem(userId: string, productId: string, quantity?: number): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    updateQuantity(userId: string, itemId: string, quantity: number): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    removeItem(userId: string, itemId: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    saveForLater(userId: string, itemId: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    moveToCart(userId: string, itemId: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    applyCoupon(userId: string, code: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    removeCoupon(userId: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        items: import("../models/Cart.model").ICartItem[];
        savedForLater: import("../models/Cart.model").ICartItem[];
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
    clearCart(userId: string): Promise<void>;
    private formatCart;
}
export declare const cartService: CartService;
//# sourceMappingURL=cart.service.d.ts.map