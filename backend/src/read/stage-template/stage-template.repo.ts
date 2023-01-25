import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma-client/prisma.service";
import { StageTemplate } from "@prisma/client";


@Injectable()
export class StageTemplateRepo {
    constructor(
        private prisma: PrismaService){}

    public async createStageTemplate(stageTemplate: StageTemplate){
        return this.prisma.stageTemplate.create({data: stageTemplate})
    }

    public async deleteStageTemplateId(stageTemplateId: string){
        return this.prisma.stageTemplate.delete({where:{id: stageTemplateId}})
    }

    public async getStageTemplateId(stageTemplateId: string){
        return this.prisma.stageTemplate.findMany({where:{id: stageTemplateId}})
    }
}

