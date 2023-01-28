import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma-client/prisma.service";
import { QuestTemplate } from "@prisma/client";


@Injectable()
export class QuestTemplateRepo {
    constructor(
        private prisma: PrismaService){}

    public async createQuestTemplate(questTemplate: QuestTemplate){
        return this.prisma.questTemplate.create({data: questTemplate})
    }

    public async deleteQuestTemplateId(questTemplateId: string){
        return this.prisma.questTemplate.delete({where:{id: questTemplateId}})
    }

    public async getQuestTemplateId(questTemplateId: string){
        return this.prisma.questTemplate.findMany({where:{id: questTemplateId}})
    }


}