import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { RubricRepo } from "../infrastructure/rubric.repo";
import { Rubric } from "@prisma/client";

@Controller('rubric')
export class RubricController {
  constructor(private rubricRepository: RubricRepo) {}

  @Post()
  public async createRubric(@Body() rubric: Rubric) {
    return this.rubricRepository.createRubric(rubric);
  }

  @Put('/:rubricId')
  public async updateRubric(@Param('rubricId') rubricId: string, @Body() rubric: Rubric) {
    return this.rubricRepository.updateRubric(rubricId, rubric);
  }

  @Get('/:rubricId')
  public async getRubricById(@Param('rubricId') rubricId: string) {
    return this.rubricRepository.getRubricById(rubricId);
  }

  @Get()
  public async getAllRubrics() {
    return this.rubricRepository.getAllRubrics();
  }

  @Delete('/:rubricId')
  public async deleteRubricById(@Param('rubricId') rubricId: string) {
    return this.rubricRepository.deleteRubricById(rubricId);
  }
}
