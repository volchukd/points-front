import { Injectable } from "@nestjs/common";
import { Rubric } from "@prisma/client";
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

    public async deleteRubricId(rubricId: string){
        return this.prisma.rubric.delete({where:{id: rubricId}})
    }

    public async getRubricId(rubricId: string){
        return this.prisma.rubric.findUnique({where:{id: rubricId}, include:{Publication: true}})
    }


}