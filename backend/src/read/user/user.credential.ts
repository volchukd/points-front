import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()

export class UserCredential{
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    userId: string;

    @Column()
    password: string;

}
