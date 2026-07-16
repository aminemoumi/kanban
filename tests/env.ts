import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const mongoDownloadDir = resolve(process.cwd(), '.cache', 'mongodb-binaries');

mkdirSync(mongoDownloadDir, { recursive: true });

process.env.NODE_ENV = 'test';
process.env.PORT = process.env.PORT || '3000';
process.env.MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/visiplus_test';
process.env.JWT_SECRET =
  process.env.JWT_SECRET || 'test-secret-key-at-least-32-characters';
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
process.env.CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
process.env.MONGOMS_DOWNLOAD_DIR = mongoDownloadDir;
process.env.MONGOMS_PREFER_GLOBAL_PATH = 'false';
