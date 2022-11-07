import {Body, Controller, Put} from "@nestjs/common";
import { UpdateDateColumn } from "typeorm";
import { InfoBlockRepo } from "./info-block.repo";
import { InfoBlock } from "../entity/info-block.entity";


@Controller()
export class InfoBlockController {
    constructor(private infoBlockRepository: InfoBlockRepo) {
    }
        
    @Put('/info-blocks/update')
    public async updateInfoBlock(@Body() infoBlocks: InfoBlock[]){
        await this.infoBlockRepository.updateInfoBlock(infoBlocks)
    }
}
