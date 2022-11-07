import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()

export class UserData{
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    userId: string;

    @Column()
    data: string;

}
