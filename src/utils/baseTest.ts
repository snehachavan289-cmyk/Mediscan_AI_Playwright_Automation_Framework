import { test as base } from '@playwright/test';
import { loadEnvConfig } from '../config/env.config';

const env = process.env.ENV || 'stage';
const envConfig = loadEnvConfig(env);

type Fixtures = {
  credentials: {
    email: string;
    password: string;
  };
};

export const test = base.extend<Fixtures>({
  credentials: async ({}, use) => {
    await use({
      email: envConfig.email,
      password: envConfig.password,
    });
  },
});

export { expect } from '@playwright/test';
