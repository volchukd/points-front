import {Body, Controller, Delete, Get, Param, Post, Put} from "@nestjs/common";
import {PublicationRepo} from "../infrastructure/publication.repo";
import { Publication } from "src/read/entity/publication.entity";



@Controller('publication')
export class PublicationController {
    constructor(private publicationRepository: PublicationRepo) {
    }

    @Put('/:publicationId/title')
    public async updatePublicationTitle(@Body() updatedTitle: string, @Param('publicationId') publicationId: string) {
        await this.publicationRepository.updateTitleById(publicationId, updatedTitle)
    }

    @Get('/:publicationId')
    public async getPublication(@Param('publicationId') publicationId: string) {
        await this.publicationRepository.getPublication(publicationId)
    }

    @Delete('/:publication/publicationId/delete')
    public async deletePublicationById(@Param('publicationId') publicationId: string){
        await this.publicationRepository.deletePublicationById(publicationId)
    }

    @Post('/:publication/create')
    public async createPublication(@Body() publication: Publication) {
        await this.publicationRepository.createPublication(publication)
    }
    @Get()
    public async get много айди тоже самое как другой гет


    put update массив инфоблоков 
    прокинуть массив в публикации через ?  через body info-block[] save publication с новыми блоками
    
}
    
