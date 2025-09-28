import { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { createToken } from "controllers/token";
import { bodySchemaMiddleware } from "lib/middlewares";

let tokenSchema = yup.object({
  email: yup.string().email().required(),
  code: yup.number().required(),
});

const handler = methods({
  async post(req: NextApiRequest, res: NextApiResponse) {
    try {
      const { email, code } = req.body;
      const token = await createToken(email, code);
      res.status(200).json({ token });
    } catch (err: any) {
      if (err.message === "Email or code incorrect") {
        return res.status(401).json({ message: err.message });
      }
      if (err.message === "User data or userId is null or undefined") {
        return res.status(500).json({ message: err.message });
      }
      console.error("Error generating token:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  },
});

export default bodySchemaMiddleware(tokenSchema, handler);
