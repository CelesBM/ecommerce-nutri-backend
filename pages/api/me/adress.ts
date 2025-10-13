import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { authMiddleware, bodySchemaMiddleware } from "lib/middlewares";
import { updateUserAddressById } from "controllers/users";

const addressSchema = yup.object({
  address: yup.string().required(),
});

const handler = methods({
  async patch(req: NextApiRequest, res: NextApiResponse, token) {
    try {
      const { address } = req.body;
      const response = await updateUserAddressById(token.userId, address);
      res.status(200).send(response);
    } catch (err) {
      res
        .status(400)
        .send({ message: err.message || "Error updating address" });
    }
  },
});

const protectedHandler = authMiddleware(handler);

export default methods({
  patch: bodySchemaMiddleware(addressSchema, protectedHandler),
});
