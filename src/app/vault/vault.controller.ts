import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, HttpCode } from '@nestjs/common';
import { VaultService } from './vault.service';
import { CreateVaultDto } from './dto/create-vault.dto';
import { UpdateVaultDto } from './dto/update-vault.dto';
import { VaultNotFoundException } from './exceptions/vault-not-found.exception';

@Controller('vault')
export class VaultController {
  constructor(private readonly vaultService: VaultService) {}

  @Get()
  async getAll() {
   const {vaults} = await this.vaultService.getAll()
   return {vaults: vaults}
  }

  @Get(':vaultId')
  async getById(@Param('vaultId') vaultId: string) {
   const {vault} = await this.vaultService.getByID(+vaultId)

   if(!vault){ throw new VaultNotFoundException()}

   return {vault: vault}
  }

  @Post()
  async createVault(@Body() requestBody: CreateVaultDto) {
    const {createdVault} = await this.vaultService.createVault({
      ...requestBody
    })

    return {createdVault: createdVault}
  }


  @Patch(':id')
  async  updateVault(@Param('id') id: string, @Body() updateVaultDto: UpdateVaultDto) {
   const {vault} = await this.vaultService.getByID(+id)
   
   if(!vault){ throw new VaultNotFoundException() }

   const {updatedVault} = await this.vaultService.updateVault(vault, updateVaultDto)

   return {updatedVault}
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteVault(@Param('id') id: string) {
      await this.vaultService.deleteVault(+id)
    }
}
