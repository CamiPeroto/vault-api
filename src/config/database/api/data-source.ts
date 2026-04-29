import "dotenv/config";

import { DataSource } from "typeorm";
import { entities } from "./data-source-factory";

const apiDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  schema: process.env.DB_SCHEMA,
  entities,
  migrations: ["dist/database/migrations/**/*.js"],
});

export default apiDataSource;
