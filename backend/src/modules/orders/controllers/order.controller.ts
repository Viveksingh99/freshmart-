import { Request, Response } from 'express';
import { orderService } from '../services/order.service';
import { asyncHandler, successResponse, paginatedResponse } from '../../../utils/helpers';
import { getParam } from '../../../utils/params';
import { OrderStatus } from '../models/Order.model';

export class OrderController {
  create = asyncHandler(async (req: Request, res: Response) => {
    const order = await orderService.createOrder(req.user!.id, req.body);
    successResponse(res, order, 'Order placed successfully', 201);
  });

  verifyPayment = asyncHandler(async (req: Request, res: Response) => {
    const order = await orderService.verifyPayment(
      req.body.orderId,
      req.body.razorpayPaymentId,
      req.body.razorpaySignature,
    );
    successResponse(res, order, 'Payment verified');
  });

  getUserOrders = asyncHandler(async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const result = await orderService.getUserOrders(req.user!.id, page, limit);
    paginatedResponse(res, result.orders, result.total, page, limit);
  });

  getOrder = asyncHandler(async (req: Request, res: Response) => {
    const isAdmin = req.user!.role === 'admin';
    const order = await orderService.getOrderByNumber(
      getParam(req, 'orderNumber'),
      isAdmin ? undefined : req.user!.id,
    );
    successResponse(res, order);
  });

  updateStatus = asyncHandler(async (req: Request, res: Response) => {
    const order = await orderService.updateStatus(
      getParam(req, 'id'),
      req.body.status as OrderStatus,
      req.body.note,
    );
    successResponse(res, order, 'Order status updated');
  });

  getAllOrders = asyncHandler(async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const result = await orderService.getAllOrders(page, limit, req.query.status as OrderStatus);
    paginatedResponse(res, result.orders, result.total, page, limit);
  });
}

export const orderController = new OrderController();
