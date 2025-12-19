import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

export function loadEnvConfig(env: string) {
  const envFile = path.resolve(
    __dirname,
    `./env/.env.${env}`
  );

  if (!fs.existsSync(envFile)) {
    throw new Error(`Env file not found: ${envFile}`);
  }

  dotenv.config({ path: envFile });

  return {
    baseUrl: process.env.BASE_URL!,
    email: process.env.USER_EMAIL!,
    password: process.env.USER_PASSWORD!,
  };
}
