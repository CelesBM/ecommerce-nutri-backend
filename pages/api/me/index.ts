import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { getUserById, updateUserById } from "controllers/users";
import { authMiddleware, bodySchemaMiddleware } from "lib/middlewares";

let patchSchema = yup.object({
  email: yup.string().email().notRequired(),
  address: yup.string().notRequired(),
  cellphone: yup.string().notRequired(),
  userData: yup.object().notRequired(),
});

const handler = methods({
  async get(req: NextApiRequest, res: NextApiResponse, token) {
    try {
      const userData = await getUserById(token.userId);
      res.status(200).json(userData);
    } catch (err: any) {
      res.status(500).json({ message: "Error fetching user data", error: err });
    }
  },

  async patch(req: NextApiRequest, res: NextApiResponse, token) {
    try {
      const updatedUser = await updateUserById(token.userId, req.body);
      res.status(200).json(updatedUser);
    } catch (err: any) {
      res.status(500).json({ message: "Error updating user data", error: err });
    }
  },
});

const protectedHandler = authMiddleware(handler);

export default methods({
  get: protectedHandler,
  patch: bodySchemaMiddleware(patchSchema, protectedHandler),
});
