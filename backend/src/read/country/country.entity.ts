import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()

export class Country{
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    title: string;

    @Column()
    img: string;

}
