import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { VaultRelations } from "./vault.relations";

@Entity()
export class Vault extends VaultRelations {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  siteUrl: string;

  @Column({
    type: "varchar",
    unique: true,
    length: 255,
  })
  email: string;

  @Column()
  passwordEncrypted: string;

 @Column({ nullable: true })
  description?: string;

  @Column({nullable: true})
  categoryId?: number;

  @Column({ type: "integer" })
  userId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
