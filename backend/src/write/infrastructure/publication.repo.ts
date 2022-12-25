import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import { Publication } from "src/read/publication/publication.entity";
import { InfoBlock } from "src/read/info-block/info-block.entity";
import { PrismaService } from "src/prisma-client/prisma.service";

@Injectable()
export class PublicationRepo {
    constructor(
        private prisma: PrismaService
    ) {}

    async findAll(): Promise<Publication[]> {
        return this.prisma.publication.findMany();
      }

    public async updateTitleById(publicationId: string, title: string) {
        return this.publicationRepository.update(publicationId, {title})
    }
 
    public async deletePublicationById(publicationId: string) {
        return this.publicationRepository.delete(publicationId)
    }

    public async getPublication(publicationId: string) {
          return this.publicationRepository.findOneBy({id: publicationId})
    }

    public async createPublication(publication: Publication){
        return this.publicationRepository.save(publication)
    }

    public async getPublications(publicationsId: string[]) {
        return this.publicationRepository.find()
    }

    public async updateInfoBlocksList(infoBlocks: InfoBlock[]) {
        return this.publicationRepository.save(infoBlocks)
    }
  }
