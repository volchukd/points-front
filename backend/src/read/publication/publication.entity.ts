import {Column, Entity, PrimaryColumn} from "typeorm";


@Entity()
export class Publication {
    @PrimaryColumn()
    id: string;

    @Column()
    rubricId: string;

    @Column()
    countryId: string;

    @Column()
    title: string;

    @Column()
    isDraft: boolean;

    @Column()
    deletedAt: Date;

    @Column()
    tags: string;
}