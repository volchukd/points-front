    import {Body, Controller, Delete, Get, Param, Post, Put} from "@nestjs/common";
import { InfoBlockRepo } from "../infrastructure/info-block.repo";
import { InfoBlock } from "@prisma/client";
import { SrvRecord } from "dns";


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

    @Put('/:infoBlockId/value')
    public async updateInfoBlockValue(@Body() updatedInfoBlockValue: string, @Param('infoBlockId') infoBlockId: string){
        return this.infoBlockRepository.updateInfoBlockValue(infoBlockId, updatedInfoBlockValue)
    }

    @Get('/:id')
    public async getInfoBlockId(@Param('id') id: string){
        return this.infoBlockRepository.getInfoBlockId(id)
    }

    @Get()
    public async getInfoBlocks(){
        return this.infoBlockRepository.findAll()
    }

    @Delete('/:id')
    public async deleteInfoblockById(@Param('infoBlockId') infoBlockId: string){
        await this.infoBlockRepository.deleteInfoBlockById(infoBlockId)
        await this.infoBlockRepository.deleteInfoBlockFromSubTable(infoBlockId)
    }
}
