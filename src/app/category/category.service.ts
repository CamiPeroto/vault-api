import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import type { Repository } from 'typeorm';
import { CategoryNotFoundException } from './exceptions/category-not-found.exception';

@Injectable()
export class CategoryService {
constructor (
  @InjectRepository (Category)
  private readonly categoryRepository: Repository<Category>
  ){}

  async getAll(): Promise<{ categories: Category[]}> {
  const categories = await this.categoryRepository.find()

  return {categories}
  }

  async findCategoryByID(id: number): Promise<{category: Category | null}> {
   const category = await this.categoryRepository.findOneBy({ id })

   return {category}
  }

  async createCategory(createCategoryDto: CreateCategoryDto): Promise<{createdCategory: Category}> {
   const categoryEntity = this.categoryRepository.create(createCategoryDto)

   const createdCategory = await this.categoryRepository.save(categoryEntity)

   return { createdCategory }
  }


 async updateCategory(category: Category, updateCategoryDto: UpdateCategoryDto): Promise<{updatedCategory: Category}> {
  const updatedCategory = {
    ...category,
    ...updateCategoryDto
  }

  await this.categoryRepository.save(updatedCategory)

  return {updatedCategory}
  }

  async deleteCategory(categoryId: number): Promise<{deletedCategory: Category}>{
    const category = await this.categoryRepository.findOneBy({
      id: categoryId
    })
    if (!category) throw new  CategoryNotFoundException()

      const deletedCategory  = await this.categoryRepository.remove(category)

      return {deletedCategory}
  }
}
