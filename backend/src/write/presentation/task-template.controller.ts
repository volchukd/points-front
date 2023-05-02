import { Body, Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { TaskTemplate } from "@prisma/client";
import { TaskTemplateRepo } from "../infrastructure/task-template.repo";

@Controller('taskTemplate')
export class TaskTemplateController {
    constructor(private taskTemplateRepository: TaskTemplateRepo) {
    }

    @Post('create')
    public async createTaskTemplate(@Body() taskTemplate : TaskTemplate){
        await this.taskTemplateRepository.createTaskTemplate(taskTemplate)
        }
         
    
    @Delete('/:taskTemplateId')
    public async deleteTaskTemplate(@Param('taskTemplateId') taskTemplateId: string){
        await this.taskTemplateRepository.deleteTaskTemplate(taskTemplateId)
    }

    @Get('/:taskTemplateId')
    public async getTaskTemplates(@Param('taskTemplateId') taskTemplateId: string){
        return this.taskTemplateRepository.getTaskTemplateById(taskTemplateId)
    }

    @Get()
    public async getAllTaskTemplates(){
        return this.taskTemplateRepository.getAllTaskTemplates()
    }
}

