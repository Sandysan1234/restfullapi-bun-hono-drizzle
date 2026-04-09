import { Context } from "hono";
import type { ContentfulStatusCode, StatusCode } from "hono/utils/http-status";

type Meta = {
  page?: number;
  limit?: number;
  total?: number;
};

type SuccessResponse<T> = {
  success: true;
  message?: string;
  data: T;
  meta?: Meta;
};

type ErrorResponse = {
  success: false;
  message: string;
  errors?: any;
};

export const res = {
  success: <T>(
    c: Context,
    data: T,
    message = "OK",
    status: ContentfulStatusCode = 200,
    meta?: Meta,
  ) => {
    const body: SuccessResponse<T> = {
      success: true,
      message,
      data,
      ...(meta && { meta }),
    };

    return c.json(body, status);
  },

  error: (
    c: Context,
    message = "Internal Server Error",
    status: ContentfulStatusCode = 500,
    errors?: any,
  ) => {
    const body: ErrorResponse = {
      success: false,
      message,
      ...(errors && { errors }),
    };

    return c.json(body, status);
  },
};
