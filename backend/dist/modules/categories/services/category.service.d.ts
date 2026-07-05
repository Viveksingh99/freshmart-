import { ICategory } from '../models/Category.model';
export declare class CategoryService {
    create(data: Partial<ICategory>, file?: Express.Multer.File): Promise<import("mongoose").Document<unknown, {}, ICategory, {}, {}> & ICategory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, data: Partial<ICategory>, file?: Express.Multer.File): Promise<import("mongoose").Document<unknown, {}, ICategory, {}, {}> & ICategory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    delete(id: string): Promise<import("mongoose").Document<unknown, {}, ICategory, {}, {}> & ICategory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getAll(includeInactive?: boolean): Promise<(import("mongoose").FlattenMaps<ICategory> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getWithSubcategories(): Promise<Array<{
        _id: unknown;
        name: string;
        slug: string;
        description?: string;
        image?: string;
        subcategories: Array<{
            _id: unknown;
            name: string;
            slug: string;
            image?: string;
        }>;
    }>>;
    getBySlug(slug: string): Promise<import("mongoose").Document<unknown, {}, ICategory, {}, {}> & ICategory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
export declare const categoryService: CategoryService;
//# sourceMappingURL=category.service.d.ts.map