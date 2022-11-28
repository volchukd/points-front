import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import { Publication } from "src/read/entity/publication.entity";
import {Repository} from "typeorm";

@Injectable()
export class PublicationRepo {
    constructor(
        @InjectRepository(Publication)
        private publicationRepository: Repository<Publication>
    ) {}

    async findAll(): Promise<Publication[]> {
        return this.publicationRepository.find();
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
}