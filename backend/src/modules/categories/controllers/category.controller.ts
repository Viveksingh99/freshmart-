import { Request, Response } from 'express';
import { categoryService } from '../services/category.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';

export class CategoryController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const category = await categoryService.create(req.body, req.file);
    successResponse(res, category, 'Category created', 201);
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const category = await categoryService.update(getParam(req, 'id'), req.body, req.file);
    successResponse(res, category, 'Category updated');
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const category = await categoryService.delete(getParam(req, 'id'));
    successResponse(res, category, 'Category deleted');
  });

  getAll = asyncHandler(async (req: Request, res: Response) => {
    const categories = await categoryService.getAll(req.query.all === 'true');
    successResponse(res, categories);
  });

  getWithSubcategories = asyncHandler(async (_req: Request, res: Response) => {
    const categories = await categoryService.getWithSubcategories();
    successResponse(res, categories);
  });

  getBySlug = asyncHandler(async (req: Request, res: Response) => {
    const category = await categoryService.getBySlug(getParam(req, 'slug'));
    successResponse(res, category);
  });
}

export const categoryController = new CategoryController();
