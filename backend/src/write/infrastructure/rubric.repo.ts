import { Injectable } from "@nestjs/common";
import { InfoBlock, Publication, Rubric } from "@prisma/client";
import { title } from "process";
import { PrismaService } from "src/prisma-client/prisma.service";


@Injectable()
export class RubricRepo {
    constructor(
        private prisma: PrismaService){}

    async findAll(): Promise<Rubric[]> {
        return this.prisma.rubric.findMany();
        }

    public async createRubric(rubric: Rubric){
        return this.prisma.rubric.create({data: rubric})
    }

    public async deleteRubricById(rubricId: string){
        return this.prisma.rubric.delete({where:{id: rubricId}})
    }

    public async getRubricId(rubricId: string){
        return this.prisma.rubric.findUnique( {where:{id: rubricId}, include:{Publication: true}})
    }

    public async editRubric(rubricId: string){
        return this.prisma.rubric.update({where:{id: rubricId}, data: title})
    }
}