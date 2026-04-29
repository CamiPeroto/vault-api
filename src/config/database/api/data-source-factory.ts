import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type {
  TypeOrmModuleOptions,
  TypeOrmOptionsFactory,
} from "@nestjs/typeorm";
import { Category } from "../../../app/category/entities/category.entity";
import { Vault } from "../../../app/vault/entities/vault.entity";
import { User } from "../../../app/user/entities/user.entity";
import {
  apiDatabaseConfigName,
  type ApiDatabaseConfig,
} from "../../environment/api-database.config";
import { environmentConfigName, type EnvironmentConfig } from "../../environment/environment.config";

export const entities = [User, Vault, Category];

@Injectable()
export class ApiDatabaseFactory implements TypeOrmOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createTypeOrmOptions(): Promise<TypeOrmModuleOptions> | TypeOrmModuleOptions {
    const { host, port, username, password, database, schema } =
      this.configService.getOrThrow<ApiDatabaseConfig>(apiDatabaseConfigName);

    const { nodeEnv } = this.configService.getOrThrow<EnvironmentConfig>(
      environmentConfigName,
    );

    const isInDevelopment = nodeEnv === "development";

    return {
      type: "postgres",
      host,
      port,
      username,
      password,
      database,
      schema,
      entities,
      logging: isInDevelopment,
      synchronize: isInDevelopment,
    };
  }
}
