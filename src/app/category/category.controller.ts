import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { CategoryService } from "./category.service";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";
import { CategoryNotFoundException } from "./exceptions/category-not-found.exception";

@Controller("category")
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  async getAll() {
    const {categories} = await this.categoryService.getAll()
    return {categories: categories }
  }

  @Get(":categoryId")
  async getById(@Param("categoryId") categoryId: string) {
    const {category} = await this.categoryService.findCategoryByID(+categoryId);

    if (!category) { throw new CategoryNotFoundException()}

    return {category: category}
  }

  @Post()
  async create(@Body() requestBody: CreateCategoryDto) {
    const {createdCategory} = await this.categoryService.createCategory({
      ...requestBody
    })
    return {createdCategory: createdCategory}
  }

@Patch(":categoryId")
async updateCategory(@Param("categoryId") categoryId: string, @Body() updateCategoryDto: UpdateCategoryDto) {
  const { category } = await this.categoryService.findCategoryByID(+categoryId)
  if (!category) { throw new CategoryNotFoundException()}

  const { updatedCategory } = await this.categoryService.updateCategory(category, updateCategoryDto)

  return { updatedCategory }
}
 
@Delete(":categoryId")
@HttpCode(HttpStatus.NO_CONTENT)
async deleteCategory(@Param("categoryId") categoryId: string) {
  await this.categoryService.deleteCategory(+categoryId)
}
}
