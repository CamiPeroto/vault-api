import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import  { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';

@Injectable()
export class UserService {
constructor(
@InjectRepository(User)
  private readonly userRepository : Repository<User>
){}

 async  createUser(createUserDto: CreateUserDto): Promise<{createdUser: User}> {
  const userEntity = this.userRepository.create(createUserDto)

  const createdUser = await this.userRepository.save(userEntity)

    return {createdUser}
  }


  async updateUser(user: User, updateUserDto: UpdateUserDto): Promise<{updatedUser}> {
   const updatedUser = {
    ...user,
    ...updateUserDto
   }
   await this.userRepository.save(updatedUser)

   return {updatedUser}
  }

  
  // remove(id: number) {
  //   return `This action removes a #${id} user`;
  // }

  
  // findAll() {
  //   return `This action returns all user`;
  // }

 async getById(id: number): Promise<{user: User | null}> {
  const user = await this.userRepository.findOneBy({id})

  return {user }
 }
}
