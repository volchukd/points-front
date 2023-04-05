import { Injectable } from "@nestjs/common";
import { Rubric, Publication } from "@prisma/client";
import { PrismaService } from "src/prisma-client/prisma.service";

@Injectable()
export class RubricRepo {
  constructor(private prisma: PrismaService) {}

  async getAllRubrics(): Promise<Rubric[]> {
    return this.prisma.rubric.findMany({ include: { Publication: true } });
  }

  async getRubricById(rubricId: string): Promise<Rubric> {
    return this.prisma.rubric.findUnique({
      where: { id: rubricId },
      include: { Publication: true },
    });
  }

  async createRubric(rubric: Rubric): Promise<Rubric> {
    return this.prisma.rubric.create({ data: rubric });
  }

  async updateRubric(rubricId: string, rubric: Rubric): Promise<Rubric> {
    return this.prisma.rubric.update({
      where: { id: rubricId },
      data: rubric,
      include: { Publication: true },
    });
  }

  async deleteRubricById(rubricId: string): Promise<Rubric> {
    return this.prisma.rubric.delete({
      where: { id: rubricId },
      include: { Publication: true },
    });
  }
}
