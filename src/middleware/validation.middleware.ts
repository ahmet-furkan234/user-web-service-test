import type { NextFunction, Request, Response } from "express";

import type { ZodSchema } from "zod";

type RequestWithBody<TBody> = Request<unknown, unknown, TBody>;

export function validateBody<TBody>(schema: ZodSchema<TBody>) {
  return (req: RequestWithBody<TBody>, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res
        .status(400)
        .json({ message: "Validation failed", issues: result.error.flatten() });
      return;
    }
    req.body = result.data;
    next();
  };
}
