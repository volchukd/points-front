import { Body, Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { QuestTemplate } from "@prisma/client";
import { QuestTemplateRepo } from "../infrastructure/quest-template.repo";

@Controller('questTemplate')
export class QuestTemplateController {
    constructor(private questTemplateRepository: QuestTemplateRepo) {
    }

    @Post('create')
    public async createQuestTemplate(@Body() questTemplate : QuestTemplate){
        await this.questTemplateRepository.createQuestTemplate(questTemplate)
        }
         
    
    @Delete('/:questTemplateId/delete')
    public async deleteQuestTemplateId(@Param('questTemplateId') questTemplateId: string){
        await this.questTemplateRepository.deleteQuestTemplateId(questTemplateId)
    }

    @Get()
    public async getQuestTemplateId(@Param('questTemplateId') questTemplateId: string){
        return this.questTemplateRepository.getQuestTemplateId(questTemplateId)
    }
}