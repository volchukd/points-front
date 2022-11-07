import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {InfoBlock} from "./info-block.entity";
import {Repository} from "typeorm";


@Injectable()
export class InfoBlockService {
    constructor(@InjectRepository(InfoBlock)
    private infoBlockRepository: Repository<InfoBlock>) {
    }

    
}