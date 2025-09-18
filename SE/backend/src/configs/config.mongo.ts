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
    port: process.env.DEV_APP_PORT || 5001,// port
  },
  db: {
    host: process.env.DEV_DB_HOST || "localhost",// tên host
    port: process.env.DEV_DB_PORT || 27017,// port
    name: process.env.DEV_DB_NAME || "REDI-MIT-DEV",// tên database
  },
};

const prod: EnvConfig = {
  app: {
    port: process.env.PROD_APP_PORT || 5000,// port
  },
  db: {
    host: process.env.PROD_DB_HOST || "localhost",// tên host
    port: process.env.PROD_DB_PORT || 27017,// port
    name: process.env.PROD_DB_NAME || "REDI-MIT-DEV",// tên database
  },
};

const config: Record<string, EnvConfig> = { dev, prod };
const env = (process.env.NODE_ENV as keyof typeof config) || "dev";

export default config[env];
