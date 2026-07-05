import { v2 as cloudinary } from 'cloudinary';
export { cloudinary };
export declare const uploadToCloudinary: (file: Express.Multer.File, folder?: string) => Promise<{
    url: string;
    publicId: string;
}>;
export declare const deleteFromCloudinary: (publicId: string) => Promise<void>;
//# sourceMappingURL=cloudinary.d.ts.map