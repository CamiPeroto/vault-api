import { Module } from "@nestjs/common";
import { JwtModule as NestjsJwtModule } from '@nestjs/jwt'
import { JwtService } from "./jwt.service";

@Module({
    imports: [NestjsJwtModule],
    providers: [JwtService],
    exports: [JwtService]
})

export class JwtModule {}