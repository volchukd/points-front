import { Body, Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { Rubric } from "./rubric.entity";
import { RubricRepo } from "./rubric.repo";

@Controller('rubric')
export class RubricController {
    constructor(private rubricRepository: RubricRepo) {
    }

    @Post('/:rubric/create')
    public async createRubric(@Body() rubric : Rubric){
        await this.rubricRepository.createRubric(rubric)
        }
    
    @Delete('/:rubric/delete')
    public async deleteRubricId(@Param('rubricId') rubricId: string){
        await this.rubricRepository.deleteRubricId(rubricId)
    }



}