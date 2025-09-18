module.exports = {
  apps: [
    {
      name: "backend",
      cwd: "./backend",
      script: "dist/app.js",
      env: {
        NODE_ENV: "prod",
        GOOGLE_CLOUD_PROJECT_ID: "wired-freehold-460006-k5",
        GOOGLE_CLOUD_BUCKET_NAME: "redi-mit",
        GOOGLE_APPLICATION_CREDENTIALS: "./gcs-key.json",
        CONNECTION_STRING: "mongodb://localhost:27017/REDI-MIT/REDI-MIT-DEV",
      },
    },
    {
      name: "worker",
      cwd: "./backend",
      script: "dist/worker/worker.js",
      env: {
        NODE_ENV: "prod",
        GOOGLE_CLOUD_PROJECT_ID: "wired-freehold-460006-k5",
        GOOGLE_CLOUD_BUCKET_NAME: "redi-mit",
        GOOGLE_APPLICATION_CREDENTIALS: "./gcs-key.json",
        CONNECTION_STRING: "mongodb://localhost:27017/REDI-MIT/REDI-MIT-DEV",
      },
    },
    {
      name: "frontend",
      cwd: "./frontend",
      script: "npm",
      args: "run start",
      env: {
        NODE_ENV: "production",
        NEXT_PUBLIC_API_BASE_URL: "https://api.redimit.io.vn/v1/api",
      },
    },
  ],
};
