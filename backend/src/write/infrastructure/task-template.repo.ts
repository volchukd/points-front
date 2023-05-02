import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma-client/prisma.service";
import { Rubric, TaskTemplate } from "@prisma/client";
import { promises } from "dns";


@Injectable()
export class TaskTemplateRepo {
    constructor(
        private prisma: PrismaService){}

    public async getAllTaskTemplates(): Promise<TaskTemplate[]>{
        return this.prisma.taskTemplate.findMany();
    }

    public async createTaskTemplate(taskTemplate: TaskTemplate){
        return this.prisma.taskTemplate.create({data: taskTemplate})
    }

    public async deleteTaskTemplate(taskTemplateId: string){
        return this.prisma.taskTemplate.delete({where:{id: taskTemplateId}})
    }

    public async getTaskTemplateById(taskTemplateId: string){
        return this.prisma.taskTemplate.findUnique({where:{id: taskTemplateId}})
    }
}

