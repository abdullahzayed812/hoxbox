import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { ValidationError } from "./errorHandler";

export function validate(schema: ZodSchema, target: "body" | "query" | "params" = "body") {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);
    if (!result.success) throw new ValidationError(result.error.flatten());
    req[target] = result.data;
    next();
  };
}
