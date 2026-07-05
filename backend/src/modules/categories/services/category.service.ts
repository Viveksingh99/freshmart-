import { Category, ICategory } from '../models/Category.model';
import { AppError, slugify } from '../../../utils/helpers';
import { uploadToCloudinary } from '../../../config/cloudinary';

export class CategoryService {
  async create(data: Partial<ICategory>, file?: Express.Multer.File) {
    const slug = slugify(data.name!);
    const existing = await Category.findOne({ slug });
    if (existing) throw new AppError('Category already exists', 409);

    let image: string | undefined;
    if (file) {
      const result = await uploadToCloudinary(file, 'freshmart/categories');
      image = result.url;
    }

    return Category.create({ ...data, slug, image });
  }

  async update(id: string, data: Partial<ICategory>, file?: Express.Multer.File) {
    const category = await Category.findById(id);
    if (!category) throw new AppError('Category not found', 404);

    if (data.name) data.slug = slugify(data.name);
    if (file) {
      const result = await uploadToCloudinary(file, 'freshmart/categories');
      data.image = result.url;
    }

    Object.assign(category, data);
    return category.save();
  }

  async delete(id: string) {
    const category = await Category.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!category) throw new AppError('Category not found', 404);
    return category;
  }

  async getAll(includeInactive = false) {
    const query = includeInactive ? {} : { isActive: true };
    return Category.find(query).sort({ sortOrder: 1, name: 1 }).lean();
  }

  async getWithSubcategories(): Promise<
    Array<{
      _id: unknown;
      name: string;
      slug: string;
      description?: string;
      image?: string;
      subcategories: Array<{ _id: unknown; name: string; slug: string; image?: string }>;
    }>
  > {
    const categories = await Category.find({ parent: null, isActive: true })
      .sort({ sortOrder: 1 })
      .lean();

    const result = await Promise.all(
      categories.map(async (cat) => {
        const subcategories = await Category.find({ parent: cat._id, isActive: true })
          .sort({ sortOrder: 1 })
          .lean();
        return { ...cat, subcategories };
      }),
    );

    return result;
  }

  async getBySlug(slug: string) {
    const category = await Category.findOne({ slug, isActive: true });
    if (!category) throw new AppError('Category not found', 404);
    return category;
  }
}

export const categoryService = new CategoryService();
