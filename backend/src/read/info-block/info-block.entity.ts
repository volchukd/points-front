import {Column, Entity, PrimaryColumn} from "typeorm";


@Entity()
export class InfoBlock {
    @PrimaryColumn()
    id: string;

    @Column()
    type: InfoBlockType;

    @Column({type: 'jsonb'})
    value: Partial<InfoBlockValue>;
}

export enum InfoBlockType {
    text='text',
    image='image',
    list='list',
    lead='lead',
    input='input',
    useCamera='useCamera',
    uploadDocument='uploadDocument',
}

interface InfoBlockValue {
    text?: string
    imageSource?: string
}