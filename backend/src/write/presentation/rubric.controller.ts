import { Body, Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { Rubric } from "./rubric.entity";
import { RubricRepo } from "./rubric.repo";

@Controller('rubric')
export class RubricController {
    constructor(private rubricRepository: RubricRepo) {
    }

    @Post('create')
    public async saveRubric(@Body() rubric : Rubric){
        await this.rubricRepository.saveRubric(rubric)
        }
    
    @Delete('/:rubricId/delete')
    public async deleteRubricId(@Param('rubricId') rubricId: string){
        await this.rubricRepository.deleteRubricId(rubricId)
    }

    @Get()
    public async getRubricId(@Param('rubricId') rubricId: string){
        return this.rubricRepository.getRubricId(rubricId)
    }
}