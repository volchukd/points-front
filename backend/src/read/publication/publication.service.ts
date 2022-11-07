import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {Publication} from "./publication.entity";
import {Repository} from "typeorm";


@Injectable()
export class PublicationService {
    constructor(@InjectRepository(Publication)
    private publicationRepository: Repository<Publication>) {
    }
} 