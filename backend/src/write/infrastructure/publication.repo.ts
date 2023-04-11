import {Injectable} from "@nestjs/common";
import { PrismaService } from "src/prisma-client/prisma.service";
import { InfoBlock } from "@prisma/client";
import { Publication } from "@prisma/client";
import { skip } from "rxjs";

@Injectable()
export class PublicationRepo {
    constructor(
        private prisma: PrismaService
    ) {}

    async findAll(params: {skip?: number; take?: number}): Promise<Publication[]> {
        const {skip, take} = params;

        if (isNaN(skip)){
            return this.prisma.publication.findMany({take})
        }
        else {
            return this.prisma.publication.findMany({skip, take})
        }
      }
 
    public async deletePublicationById(publicationId: string) {
        return this.prisma.publication.delete({where:{id: publicationId}})
    }

    public async getPublicationById(publicationId: string) {
          return this.prisma.publication.findUnique({where:{id: publicationId}, 
            include: {InfoBlockToContentEntity: {include: {infoBlock: true}}}})
    }

    public async createPublication(publication: Publication){
        return this.prisma.publication.create({data: publication, include: {InfoBlockToContentEntity: {include:{infoBlock: true}}}})
    }

    public async getInfoBlockList(){
        return this.prisma.publication.findMany({include: {InfoBlockToContentEntity: {include:{infoBlock: true}}}})
    }

    public async getPublications(publicationsId: string[]) {
        return this.prisma.publication.findMany({where: {id: {in:publicationsId}}})
    }

    public async updatePublication(publication: Publication) {
        return this.prisma.publication.updateMany({data: publication})
    }
  }
