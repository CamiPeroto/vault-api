import { IsString, Length } from "class-validator"

export class CreateUserDto {

    @IsString()
    @Length(3, 255)
    email: string
    
    @IsString()
    @Length(3, 7)
    passwordEncrypted
    
}
