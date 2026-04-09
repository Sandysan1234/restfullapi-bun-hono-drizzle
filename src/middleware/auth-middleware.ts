// middleware biasanya terdiri dari
// logger
//
// authentication middleware
//
// validation middleware

import { Context, MiddlewareHandler, Next } from "hono";

import { res } from "../routes/response";

export const authMiddleware: MiddlewareHandler = async (
  c: Context,
  next: Next,
) => {
  const isAuthenticated = true;
  if (!isAuthenticated) {
    return res.error(c, "Unauthorized", 401);
  }
  return await next();
};

//contoh penggunaan type save
// type Manusia = {
//   nama: string;
//   usia: number;
// };

// let test: Manusia = {
//   nama: "   John Doe",
//   usia: 21,
//   alamat: "jakarta",
// };
