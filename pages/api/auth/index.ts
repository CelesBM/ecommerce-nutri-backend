import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { findOrCreateAuth } from "controllers/auth";
import { authSchemaMiddleware } from "lib/middlewares";

let authSchema = yup.object({
  email: yup.string().email().required(),
});

const handler = methods({
  async post(req: NextApiRequest, res: NextApiResponse) {
    try {
      const response = await findOrCreateAuth(req.body);
      res.status(200).json(response);
    } catch (e) {
      res.status(400).json({ error: e });
    }
  },
});

export default authSchemaMiddleware(authSchema, handler);
