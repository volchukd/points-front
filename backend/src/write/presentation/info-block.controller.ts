import {Body, Controller, Get, Param, Put} from "@nestjs/common";
import { InfoBlockRepo } from "../infrastructure/info-block.repo";
import { InfoBlock } from "@prisma/client";


@Controller('info-block')
export class InfoBlockController {
    constructor(private infoBlockRepository: InfoBlockRepo) {
    }
        
    @Put('/info-blocks/update')
    public async updateInfoBlock(@Body() infoBlocks: InfoBlock[]){
        await this.infoBlockRepository.updateInfoBlock(infoBlocks)
    }

    @Get('/:id')
    public async getInfoBlockId(@Param('id') id: string){
        return this.infoBlockRepository.getInfoBlockId(id)
    }
}
