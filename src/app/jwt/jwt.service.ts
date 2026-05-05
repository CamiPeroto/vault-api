import { Injectable } from "@nestjs/common"; 
import {JwtService as NestjsJwtService} from "@nestjs/jwt"
import { readFileSync } from "node:fs";

@Injectable()
export class JwtService{
private privateKey:string
private publicKey: string 

constructor(
    private readonly jwtService: NestjsJwtService
){

    const privateKey = readFileSync('src/keys/private.pem', { encoding: 'utf8' })
    const publicKey = readFileSync('src/keys/public.pem', { encoding: 'utf8' })

    this.privateKey = privateKey
    this.publicKey = publicKey
}

async verifyAndDecodeJwt<T extends object>(jwt: string){
    const jwtPayload = await this.jwtService.verifyAsync<T>(jwt,{
        algorithms: ['RS256'],
        secret: this.privateKey,
        publicKey: this.publicKey
    })

    return jwtPayload
}

async createAccessToken(payload: {session: string}, config: {expiresIn: number}){
    const {expiresIn} = config

    const accessToken = await this.jwtService.signAsync(payload,{
        algorithm: 'RS256',
        privateKey: this.privateKey,
        expiresIn
    })
}

}