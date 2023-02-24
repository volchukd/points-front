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
         
    
    @Delete('/:taskTemplateId/delete')
    public async deleteTaskTemplateId(@Param('taskTemplateId') taskTemplateId: string){
        await this.taskTemplateRepository.deleteTaskTemplateId(taskTemplateId)
    }

    @Get()
    public async getTaskTemplateId(@Param('taskTemplateId') taskTemplateId: string){
        return this.taskTemplateRepository.getTaskTemplateId(taskTemplateId)
    }
}
