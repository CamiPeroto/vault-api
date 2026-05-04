import { Injectable } from '@nestjs/common';
import { CreateVaultDto } from './dto/create-vault.dto';
import { UpdateVaultDto } from './dto/update-vault.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Vault } from './entities/vault.entity';
import { Repository } from 'typeorm';
import { VaultNotFoundException } from './exceptions/vault-not-found.exception';

@Injectable()
export class VaultService {
constructor(
@InjectRepository(Vault)
  private readonly vaultRepository : Repository<Vault>
){}
  async getAll(): Promise<{vaults: Vault[]}> {
    const vaults = await this.vaultRepository.find() 

    return {vaults}
  }

  async getByID(id: number): Promise<{vault: Vault | null}> {
    const vault = await this.vaultRepository.findOneBy({id})

    return {vault}
  }

  async createVault(createVaultDto: CreateVaultDto): Promise<{createdVault: Vault}> {
   const vaultEntity = this.vaultRepository.create(createVaultDto)

   const createdVault = await this.vaultRepository.save(vaultEntity)

   return {createdVault}
  }

 async updateVault(vault: Vault, updateVaultDto: UpdateVaultDto): Promise<{updatedVault: Vault}> {
  const updatedVault = {
    ...vault,
    ...updateVaultDto
  }

  await this.vaultRepository.save(updatedVault)

  return {updatedVault}
  }

  async deleteVault(vaultId: number): Promise<{deletedVault: Vault}> {
  const vault = await this.vaultRepository.findOneBy({ id: vaultId})

  if (!vault) throw new VaultNotFoundException()
    const deletedVault = await this.vaultRepository.remove(vault)

  return {deletedVault}
  }
}
