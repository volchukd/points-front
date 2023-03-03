import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { RubricRepo } from "../infrastructure/rubric.repo";
import { Rubric } from "@prisma/client";

@Controller('rubric')
export class RubricController {
    constructor(private rubricRepository: RubricRepo) {
    }

    @Post('/create')
    public async createRubric(@Body() rubric : Rubric){
        await this.rubricRepository.createRubric(rubric)
        }
        
    
    @Delete('/:rubricId/delete')
    public async deleteRubricById(@Param('rubricId') rubricId: string){
        await this.rubricRepository.deleteRubricById(rubricId)
    }

    @Get('/:rubricId')
    public async getRubricId(@Param('rubricId') rubricId: string){
        return this.rubricRepository.getRubricId(rubricId)
    }

    @Get()
    public async getRubrics(){
        return this.rubricRepository.findAll()
    }

    @Put('/:ribricId')
    public async editRubric(@Param('rubricId') rubricId: string){
        return this.rubricRepository.editRubric(rubricId)
    }
}