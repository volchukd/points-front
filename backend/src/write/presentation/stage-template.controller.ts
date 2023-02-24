import { Body, Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { StageTemplate } from "@prisma/client";
import { StageTemplateRepo } from "../infrastructure/stage-template.repo";

@Controller('stageTemplate')
export class StageTemplateController {
    constructor(private stageTemplateRepository: StageTemplateRepo) {
    }

    @Post('create')
    public async createStageTemplate(@Body() stageTemplate : StageTemplate){
        await this.stageTemplateRepository.createStageTemplate(stageTemplate)
        }
         
    
    @Delete('/:stageTemplateId/delete')
    public async deleteStageTemplateId(@Param('stageTemplateId') stageTemplateId: string){
        await this.stageTemplateRepository.deleteStageTemplateId(stageTemplateId)
    }

    @Get()
    public async getStageTemplateId(@Param('stageTemplateId') stageTemplateId: string){
        return this.stageTemplateRepository.getStageTemplateId(stageTemplateId)
    }
}

