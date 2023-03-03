import {Body, Controller, Get, Param, Post, Put} from "@nestjs/common";
import { InfoBlockRepo } from "../infrastructure/info-block.repo";
import { InfoBlock } from "@prisma/client";


@Controller('info-block')
export class InfoBlockController {
    constructor(private infoBlockRepository: InfoBlockRepo) {
    }

    @Post('/create')
    public async createInfoBlock(@Body() infoBlock: InfoBlock){
        await this.infoBlockRepository.createInfoBlock(infoBlock)
    }

    @Put('/info-blocks/update')
    public async updateInfoBlocks(@Body() infoBlocks: InfoBlock[]){
        await this.infoBlockRepository.updateInfoBlocks(infoBlocks)
    }

    @Get('/:id')
    public async getInfoBlockId(@Param('id') id: string){
        return this.infoBlockRepository.getInfoBlockId(id)
    }
}
