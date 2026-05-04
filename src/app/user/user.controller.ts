import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserNotFoundException } from './exceptions/user.not-found.exception';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
 async createUser(@Body() requestBody: CreateUserDto) {
  const {createdUser} = await this.userService.createUser({
    ...requestBody
  })
    return {createdUser: createdUser}
}

  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
   const {user} = await this.userService.getById(+id)
   
   if (!user) { throw new UserNotFoundException()}
   
   const {updatedUser} = await this.userService.updateUser(user, updateUserDto)

   return {updatedUser}
  }

}
