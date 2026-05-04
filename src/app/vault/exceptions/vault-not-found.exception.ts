import { HttpException, HttpStatus } from "@nestjs/common";

export class VaultNotFoundException extends HttpException{
    constructor(){
        super("Vault not found", HttpStatus.NOT_FOUND)
    }
}