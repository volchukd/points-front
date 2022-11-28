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

    public async saveRubric(rubric: Rubric){
        return this.rubricRepository.save(rubric)
    }

    public async deleteRubricId(rubricId: string){
        return this.rubricRepository.delete(rubricId)
    }

    public async getRubricId(rubricId: string){
        return this.rubricRepository.findBy({id: rubricId})
    }


}