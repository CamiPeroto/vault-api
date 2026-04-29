import { registerAs } from "@nestjs/config";

export const apiDatabaseConfigName = "apiDatabaseConfig";

export interface ApiDatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  schema: string;
}

function getEnvOrThrow(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function getEnvironmentVariables() {
  const port = Number(getEnvOrThrow("DB_PORT"));

  if (Number.isNaN(port)) {
    throw new Error("Invalid DB_PORT: must be a number");
  }

  return {
    host: getEnvOrThrow("DB_HOST"),
    port,
    username: getEnvOrThrow("DB_USERNAME"),
    password: getEnvOrThrow("DB_PASSWORD"),
    database: getEnvOrThrow("DB_DATABASE"),
    schema: getEnvOrThrow("DB_SCHEMA"),
  } as ApiDatabaseConfig;
}

export default registerAs(apiDatabaseConfigName, getEnvironmentVariables);
