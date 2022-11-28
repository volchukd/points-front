import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {In, Repository} from "typeorm";
import { InfoBlock } from "../entity/info-block.entity";

@Injectable()
export class InfoBlockRepo {
    constructor(
        @InjectRepository(InfoBlock)
        private infoBlockRepository: Repository<InfoBlock>
    ) {}

    public async updateInfoBlock(infoBlocks: InfoBlock[]){
        return this.infoBlockRepository.save(infoBlocks)
    }

    public async getInfoBlockList(id: string[]){
        return this.infoBlockRepository.find({where: {id: In(id)}})
    }
}
