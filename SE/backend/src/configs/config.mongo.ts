interface AppConfig {
  port: number | string;
}

interface DbConfig {
  host: string;
  port: number | string;
  name: string;
}

interface EnvConfig {
  app: AppConfig;
  db: DbConfig;
}

const dev: EnvConfig = {
  app: {
    port: process.env.DEV_APP_PORT || 5001,
  },
  db: {
    host: process.env.DEV_DB_HOST || "localhost",
    port: process.env.DEV_DB_PORT || 27017,
    name: process.env.DEV_DB_NAME || "REDI-MIT-DEV",
  },
};

const prod: EnvConfig = {
  app: {
    port: process.env.PROD_APP_PORT || 5000,
  },
  db: {
    host: process.env.PROD_DB_HOST || "localhost",
    port: process.env.PROD_DB_PORT || 27017,
    name: process.env.PROD_DB_NAME || "REDIT-MIT",
  },
};

const config: Record<string, EnvConfig> = { dev, prod };
const env = (process.env.NODE_ENV as keyof typeof config) || "dev";

export default config[env];
