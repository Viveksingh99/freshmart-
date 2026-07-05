import { Request, Response } from 'express';
import { productService } from '../services/product.service';
import { asyncHandler, successResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';

export class ProductController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.create(req.body, req.files as Express.Multer.File[]);
    successResponse(res, product, 'Product created', 201);
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.update(
      getParam(req, 'id'),
      req.body,
      req.files as Express.Multer.File[],
    );
    successResponse(res, product, 'Product updated');
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.softDelete(getParam(req, 'id'));
    successResponse(res, product, 'Product deleted');
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.getById(getParam(req, 'id'));
    successResponse(res, product);
  });

  getBySlug = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.getBySlug(getParam(req, 'slug'));
    successResponse(res, product);
  });

  list = asyncHandler(async (req: Request, res: Response) => {
    await productService.list(
      {
        category: req.query.category as string,
        subcategory: req.query.subcategory as string,
        brand: req.query.brand as string,
        minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
        maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
        rating: req.query.rating ? Number(req.query.rating) : undefined,
        inStock: req.query.inStock === 'true',
        isBestSeller: req.query.isBestSeller === 'true',
        isNewArrival: req.query.isNewArrival === 'true',
        search: req.query.search as string,
        sort: req.query.sort as string,
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 20,
      },
      res,
    );
  });

  search = asyncHandler(async (req: Request, res: Response) => {
    const suggestions = await productService.searchSuggestions(
      req.query.q as string,
      req.query.category as string,
    );
    successResponse(res, suggestions);
  });

  getRelated = asyncHandler(async (req: Request, res: Response) => {
    const id = getParam(req, 'id');
    const product = await productService.getById(id);
    const related = await productService.getRelated(id, product.category.toString());
    successResponse(res, related);
  });

  addReview = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.addReview(
      getParam(req, 'id'),
      req.user!.id,
      req.body.userName,
      req.body.rating,
      req.body.comment,
    );
    successResponse(res, product, 'Review added', 201);
  });

  getHomeSections = asyncHandler(async (_req: Request, res: Response) => {
    const sections = await productService.getHomeSections();
    successResponse(res, sections);
  });
}

export const productController = new ProductController();
