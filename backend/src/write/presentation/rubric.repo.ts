import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Rubric } from "./rubric.entity";

@Injectable()
export class RubricRepo {
    constructor(
        @InjectRepository(Rubric)
        private rubricRepository: Repository<Rubric>
    ){}

    public async createRubric(rubric: Rubric){
        return this.rubricRepository.save(rubric)
    }

    public async deleteRubricId(rubricId: string){
        return this.rubricRepository.delete(rubricId)
    }

    public async updateRubric(rubricId: string, title: string){
        return this.rubricRepository.update(rubricId {title})
    }

}