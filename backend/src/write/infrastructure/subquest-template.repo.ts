import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma-client/prisma.service";
import { SubquestTemplate } from "@prisma/client";


@Injectable()
export class SubquestTemplateRepo {
    constructor(
        private prisma: PrismaService){}

    public async createSubquestTemplate(subquestTemplate: SubquestTemplate){
        return this.prisma.subquestTemplate.create({data: subquestTemplate})
    }

    public async deleteSubquestTemplate(subquestTemplateId: string){
        return this.prisma.subquestTemplate.delete({where:{id: subquestTemplateId}})
    }

    public async getSubquestTemplateById(subquestTemplateId: string){
        return this.prisma.subquestTemplate.findUnique({where:{id: subquestTemplateId}})
    }

    public async getAllSubquestTemplates(): Promise<SubquestTemplate[]>{
        return this.prisma.subquestTemplate.findMany()
    }
}


