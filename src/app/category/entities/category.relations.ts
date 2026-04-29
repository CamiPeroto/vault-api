import { ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "../../user/entities/user.entity";
import { Vault } from "../../vault/entities/vault.entity";

export class CategoryRelations {
  @ManyToOne(() => User, (user) => user.categories, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "userId" })
  user: User;

  @OneToMany(() => Vault, (vault) => vault.category)
  vaults: Vault[];
}
