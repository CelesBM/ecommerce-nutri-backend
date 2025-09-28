import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { querySchemaMiddleware } from "lib/middlewares";
import { getOneProduct } from "controllers/products";

let productsSchema = yup.object({
  productId: yup.string().required(),
});

const handler = methods({
  async get(req: NextApiRequest, res: NextApiResponse) {
    try {
      const productId = req.query.productId as string;
      const response = await getOneProduct(productId);
      res.status(200).json(response);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  },
});

export default querySchemaMiddleware(productsSchema, handler);
