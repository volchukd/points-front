import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()

export class Rubric{
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    title: string;

}
