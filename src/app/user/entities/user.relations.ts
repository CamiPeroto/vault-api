import { OneToMany } from "typeorm";
import { Category } from "../../category/entities/category.entity";
import { Vault } from "../../vault/entities/vault.entity";

export class UserRelations {
  @OneToMany(() => Category, (category) => category.user)
  categories: Category[];

  @OneToMany(() => Vault, (vault) => vault.user)
  vaults: Vault[];
}
