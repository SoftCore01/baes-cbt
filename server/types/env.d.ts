declare namespace NodeJS {
  interface ProcessEnv {
    PGUSER: string;
    PGPASSWORD: string;
    PGHOST: string;
    PGPORT: string;
    PGDATABASE: string;
    PORT: string;
    JWT_SECRET: string;
  }
}
