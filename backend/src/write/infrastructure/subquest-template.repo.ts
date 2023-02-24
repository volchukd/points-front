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

    public async deleteSubquestTemplateId(subquestTemplateId: string){
        return this.prisma.subquestTemplate.delete({where:{id: subquestTemplateId}})
    }

    public async getSubquestTemplateId(subquestTemplateId: string){
        return this.prisma.subquestTemplate.findMany({where:{id: subquestTemplateId}})
    }
}

