import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import { getAllProducts } from "controllers/products";

const handler = methods({
  async get(req: NextApiRequest, res: NextApiResponse) {
    try {
      const response = await getAllProducts();
      res.status(200).json(response.hits);
    } catch (e) {
      res.status(400).json({ error: e });
    }
  },
});

export default handler;
