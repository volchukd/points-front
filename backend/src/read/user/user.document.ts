import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()

export class UserDocument{
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    userId: string;

    @Column()
    data: string;

}
