import { IsNumber, IsOptional, IsPositive, IsString, Length } from "class-validator";

export class CreateVaultDto {

   @IsString()
   @Length(3, 255)
   title: string 

   @IsString()
   @Length(3, 255)
   siteUrl: string

   @IsString()
   @Length(3, 255)
   email: string 

   @IsString()
   @Length(3, 255)
   @IsOptional()
   description: string 

   @IsString()
   @Length(3, 255)
   passwordEncrypted: string 

    @IsNumber()
    @IsPositive()
    userId: number 

    @IsNumber()
    @IsPositive()
    @IsOptional()
    categoryId: number 



}
