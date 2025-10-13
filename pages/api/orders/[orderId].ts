import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { getOneOrder } from "controllers/orders";
import { querySchemaMiddleware } from "lib/middlewares";

let orderSchema = yup.object({
  orderId: yup.string().required(),
});

const handler = methods({
  async get(req: NextApiRequest, res: NextApiResponse, userData) {
    try {
      const { orderId } = req.query;
      const order = await getOneOrder(orderId);
      console.log("order", order);
      res.status(200).send(order);
    } catch (err) {
      res.status(400).send({ error_message: err.message || err });
    }
  },
});

export default querySchemaMiddleware(orderSchema, handler);
