import { createApp } from './app';
import { config } from './config';
import { logger } from './config/logger';
import prisma from './db/prisma';

const PORT = config.port;

const startServer = async () => {
  try {
    const app = createApp();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Current Environment: ${config.nodeEnv}`);
      logger.info(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    logger.error({ err: error }, 'Failed to start server');
    process.exit(1);
  }
};

process.on('SIGINT', async () => {
  logger.info('Graceful shutdown initiated');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('Graceful shutdown initiated');
  await prisma.$disconnect();
  process.exit(0);
});

startServer();
