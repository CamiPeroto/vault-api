import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { CategoryRelations } from "./category.relations";

@Entity()
export class Category extends CategoryRelations {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  color: string;

  @Column()
  userId: number;
}
