import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {Publication} from "../../read/publication/publication.entity";
import {Repository} from "typeorm";


@Injectable()
export class PublicationRepo {
    constructor(
        @InjectRepository(Publication)
        private publicationRepository: Repository<Publication>
    ) {}


    public async updateTitleById(publicationId: string, title: string) {
        return this.publicationRepository.update(publicationId, {title})
    }
}