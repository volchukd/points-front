import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import { Publication } from "../entity/publication.entity";


@Injectable()
export class PublicationService {
    constructor(@InjectRepository(Publication)
    private publicationRepository: Repository<Publication>) {
    }
} 