import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma-client/prisma.service";
import { TaskTemplate } from "@prisma/client";


@Injectable()
export class TaskTemplateRepo {
    constructor(
        private prisma: PrismaService){}

    public async createTaskTemplate(taskTemplate: TaskTemplate){
        return this.prisma.taskTemplate.create({data: taskTemplate})
    }

    public async deleteTaskTemplateId(taskTemplateId: string){
        return this.prisma.taskTemplate.delete({where:{id: taskTemplateId}})
    }

    public async getTaskTemplateId(taskTemplateId: string){
        return this.prisma.taskTemplate.findMany({where:{id: taskTemplateId}})
    }
}
