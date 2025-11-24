import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { routerV1 } from './routes';
import { errorHandler, notFoundHandler } from './middlewares';

export const createApp = (): Application => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/v1', routerV1);

  app.use(notFoundHandler);

  app.use(errorHandler);

  return app;
};
