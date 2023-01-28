import { Body, Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { SubquestTemplate } from "@prisma/client";
import { SubquestTemplateRepo } from "../infrastructure/subquest-template.repo";

@Controller('subquestTemplate')
export class SubquestTemplateController {
    constructor(private subquestTemplateRepository: SubquestTemplateRepo) {
    }

    @Post('create')
    public async createSubquestTemplate(@Body() subquestTemplate : SubquestTemplate){
        await this.subquestTemplateRepository.createSubquestTemplate(subquestTemplate)
        }
         
    
    @Delete('/:subquestTemplateId/delete')
    public async deleteSubquestTemplateId(@Param('subquestTemplateId') subquestTemplateId: string){
        await this.subquestTemplateRepository.deleteSubquestTemplateId(subquestTemplateId)
    }

    @Get()
    public async getSubquestTemplateId(@Param('subquestTemplateId') subquestTemplateId: string){
        return this.subquestTemplateRepository.getSubquestTemplateId(subquestTemplateId)
    }
}

