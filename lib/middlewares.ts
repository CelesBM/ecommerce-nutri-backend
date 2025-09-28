import type { NextApiRequest, NextApiResponse } from "next";
import * as yup from "yup";
import parseBearerToken from "parse-bearer-token";
import { decode } from "lib/jwt";

export function authSchemaMiddleware(
  schema: yup.ObjectSchema<yup.AnyObject>,
  callback: {
    (req: NextApiRequest, res: NextApiResponse): void;
    (req: NextApiRequest, res: NextApiResponse): void;
    (arg0: NextApiRequest, arg1: NextApiResponse): void;
  }
) {
  return async function (req: NextApiRequest, res: NextApiResponse) {
    try {
      await schema.validate(req.body);
      callback(req, res);
    } catch (err) {
      res.status(400).send({
        message: "the information is invalid",
        err,
      });
    }
  };
}
export function bodySchemaMiddleware(
  schema: yup.ObjectSchema<yup.AnyObject>,
  callback: {
    (req: NextApiRequest, res: NextApiResponse): void;
    (req: NextApiRequest, res: NextApiResponse): void;
    (arg0: NextApiRequest, arg1: NextApiResponse): void;
  }
) {
  return async function (req: NextApiRequest, res: NextApiResponse) {
    try {
      await schema.validate(req.body);
      callback(req, res);
    } catch (err) {
      res.status(400).send({
        message: "the body information is invalid",
        err,
      });
    }
  };
}

export function querySchemaMiddleware(
  schema: yup.ObjectSchema<yup.AnyObject>,
  callback: (arg0: NextApiRequest, arg1: NextApiResponse) => void
) {
  return async function (req: NextApiRequest, res: NextApiResponse) {
    try {
      await schema.validate(req.query);
      callback(req, res);
    } catch (err) {
      res.status(400).send({
        message: "the query is invalid",
        err,
      });
    }
  };
}

export function authMiddleware(handler) {
  return async function (req: NextApiRequest, res: NextApiResponse) {
    const token = parseBearerToken(req);
    if (!token) {
      return res.status(401).send({ message: "does not have a token" });
    }
    try {
      const decodedToken = decode(token);
      if (!decodedToken) {
        return res.status(401).send({ message: "the token is incorrect" });
      }
      return handler(req, res, decodedToken);
    } catch (err) {
      return res.status(401).send({ message: "invalid token", err });
    }
  };
}
