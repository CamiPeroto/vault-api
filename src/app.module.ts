import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { VaultModule } from "./app/vault/vault.module";
import { UserModule } from "./app/user/user.module";
import { CategoryModule } from "./app/category/category.module";
import { ApiDatabaseModule } from "./config/database/api/api-database.module";
import apiDatabaseConfig from "./config/environment/api-database.config";
import environmentConfig from "./config/environment/environment.config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [environmentConfig, apiDatabaseConfig],
    }),
    VaultModule,
    UserModule,
    CategoryModule,
    ApiDatabaseModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
