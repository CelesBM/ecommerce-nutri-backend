import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { createNewOrder, getAllOrders } from "controllers/orders";
import { authMiddleware, querySchemaMiddleware } from "lib/middlewares";

let productSchema = yup.object({
  productId: yup.string().required(),
});

const handler = methods({
  async post(req: NextApiRequest, res: NextApiResponse, userData) {
    try {
      const { productId } = req.query;

      if (!userData || !userData.userId) {
        throw new Error("userData.id is missing");
      }

      const userId = userData.userId;

      const response = await createNewOrder(productId as string, userId);

      res.send({
        productId: productId,
        userData: userData,
        message: "Orden creada correctamente",
        orderId: response.orderId,
        payment_url: response.init_point,
        test_payment_url: response.sandbox_init_point,
      });
    } catch (err) {
      res.status(400).send({ error_message: err.message || err });
    }
  },

  async get(req: NextApiRequest, res: NextApiResponse, userData) {
    try {
      if (!userData || !userData.userId) {
        throw new Error("userData.id is missing");
      }
      const userId = userData.userId;
      const response = await getAllOrders(userId);
      res.send(response);
    } catch (err) {
      res.status(400).send({ error_message: err.message || err });
    }
  },
});

const protectedHandler = authMiddleware(handler);

export default methods({
  get: protectedHandler,
  post: querySchemaMiddleware(productSchema, protectedHandler),
});
