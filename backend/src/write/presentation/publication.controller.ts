import {Body, Controller, Delete, Get, Param, Post, Put} from "@nestjs/common";
import {PublicationRepo} from "../infrastructure/publication.repo";
import { Publication } from "@prisma/client";
import { InfoBlock } from "@prisma/client";



@Controller('publication')
export class PublicationController {
    constructor(private publicationRepository: PublicationRepo) {
    }

    @Get('/:publicationId')
    public async getPublication(@Param('publicationId') publicationId: string) {
        return this.publicationRepository.getPublicationById(publicationId) 
        
    }

    @Delete('/:publication/publicationId/delete')
    public async deletePublicationById(@Param('publicationId') publicationId: string){
        await this.publicationRepository.deletePublicationById(publicationId)
    }


    @Post('/create')
    public async createPublication(@Body() publication: Publication) {
        await this.publicationRepository.createPublication(publication)
        return this.publicationRepository.getInfoBlockList()
    }

    @Put()
    public async updatePublication(@Body() publication: Publication) {
        await this.publicationRepository.updatePublication(publication)
    }

    @Get()
    public async getPublications(params: {skip?: number, take?: number}) {
        return this.publicationRepository.findAll(params)
    }
    
}
    
