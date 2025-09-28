import type { NextApiRequest, NextApiResponse } from "next";
import { getProducts } from "controllers/products";
import * as yup from "yup";
import { querySchemaMiddleware } from "lib/middlewares";
import methods from "micro-method-router";
import { getOffsetAndLimitFromReq } from "lib/request";

const schema = yup.object({
  q: yup.string().required(),
  limit: yup.number().optional().default(10),
  offset: yup.number().optional().default(0),
  stock: yup.string().optional().default("true"),
});

const handler = methods({
  async get(req: NextApiRequest, res: NextApiResponse) {
    const { limit, offset } = getOffsetAndLimitFromReq(req, 10, 1000);
    const query = req.query.q as string;
    const stockParam = req.query.stock;
    //console.log("stockparam", stockParam);
    const stock = stockParam as string;
    //console.log("query:", query, "stock:", stock);
    const products = await getProducts(query, limit, offset, stock);
    res.send(products);
  },
});

export default querySchemaMiddleware(schema, handler);
