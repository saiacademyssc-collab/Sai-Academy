import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase(): Promise<void> {
  if (!env.mongodbUri) {
    throw new Error(
      'MONGODB_URI is not set. Add your MongoDB Atlas or local connection string to backend/.env (or your host environment variables).'
    );
  }

  mongoose.set('strictQuery', true);

  mongoose.connection.on('error', (err) => {
    console.error('[mongodb] connection error:', err);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[mongodb] disconnected');
  });

  await mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10,
  });

  console.log(`[mongodb] connected (${mongoose.connection.name})`);
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log('[mongodb] disconnected cleanly');
  }
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
