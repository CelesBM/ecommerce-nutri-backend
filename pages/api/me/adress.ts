/*import type { NextApiRequest, NextApiResponse } from "next";
import parseBearerToken from "parse-bearer-token";
import methods from "micro-method-router";
import { decode } from "lib/jwt";
import { User } from "models/user";

const handler = methods({
  async patch(req: NextApiRequest, res: NextApiResponse, token) {
    try {
      const newAddress = req.body;
      const user = new User(token.userId);
      await user.pull();
      if (!user.data) {
        return res.status(404).send({ message: "User not found" });
      }
      user.data.address = newAddress;
      await user.push();
      res.status(200).send(user.data);
    } catch (err) {
      res
        .status(500)
        .send({ message: "Error updating user address", error: err });
    }
  },
});

function authMiddleware(callback) {
  return function (req: NextApiRequest, res: NextApiResponse) {
    const token = parseBearerToken(req);
    if (!token) {
      res.status(401).send({ message: "does not have a token" });
    }
    const decodedToken = decode(token);

    if (decodedToken) {
      callback(req, res, decodedToken);
    } else {
      res.status(401).send({ message: "the token is incorrect" });
    }
  };
}

export default authMiddleware(handler);*/
import type { NextApiRequest, NextApiResponse } from "next";
import methods from "micro-method-router";
import * as yup from "yup";
import { authMiddleware, bodySchemaMiddleware } from "lib/middlewares";
import { updateUserAddressById } from "controllers/users";

// ✅ Validación del body con Yup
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
