import { JoinColumn, ManyToOne } from "typeorm";
import { Category } from "../../category/entities/category.entity";
import { User } from "../../user/entities/user.entity";


export class VaultRelations {
  @ManyToOne(() => Category, (category) => category.vaults, {
    nullable: true,
  })
  @JoinColumn({ name: "categoryId" })
  category?: Category;

  @ManyToOne(() => User, (user) => user.vaults, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "userId" })
  user: User;
}
