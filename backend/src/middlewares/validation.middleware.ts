import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

type RequestSource = 'body' | 'query' | 'params';

export const validate =
  <T = Record<string, unknown>>(schema: ZodSchema<T>, source: RequestSource = 'body') =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      req[source] = await schema.parseAsync(req[source]);
      next();
    } catch (error) {
      next(error);
    }
  };

export const validateParams = (schema: ZodSchema) => validate(schema, 'params');
