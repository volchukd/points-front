import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import { InfoBlock } from "../entity/info-block.entity";


@Injectable()
export class InfoBlockService {
    constructor(@InjectRepository(InfoBlock)
    private infoBlockRepository: Repository<InfoBlock>) {
    }

    
}