import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm";
import { UserRelations } from "./user.relations";

@Entity()
export class User extends UserRelations {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    unique: true,
    length: 255,
  })
  email: string;

  @Column()
  passwordEncrypted: string;

  @CreateDateColumn()
  createdAt: Date;
}
