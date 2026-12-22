import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { seedReviewsIfEmpty } from './services/review.service.js';
import { seedStoreIfEmpty } from './services/store.service.js';

async function bootstrap(): Promise<void> {
  if (env.isProduction && env.adminPassword === 'saiacademy2001') {
    console.warn(
      '[security] WARNING: Default ADMIN_PASSWORD is active in production. Set a strong unique ADMIN_PASSWORD in your environment variables.'
    );
  }

  await connectDatabase();
  await seedStoreIfEmpty();
  await seedReviewsIfEmpty();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(
      `SAI Academy API & Admin Portal listening on http://127.0.0.1:${env.port} (${env.nodeEnv})`
    );
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down cleanly...`);
    server.close(async () => {
      try {
        await disconnectDatabase();
        process.exit(0);
      } catch (err) {
        console.error('Error during shutdown:', err);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  console.error('[startup-error]', err);
  process.exit(1);
});
