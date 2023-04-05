import {Body, Controller, Delete, Get, Param, Post, Put} from "@nestjs/common";
import {PublicationRepo} from "../infrastructure/publication.repo";
import { Publication } from "@prisma/client";
import { InfoBlock } from "@prisma/client";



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
        return this.publicationRepository.getPublication(publicationId)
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
    public async updateInfoBlocksList(@Body() InfoBlocks: InfoBlock[]) {
        await this.publicationRepository.updateInfoBlocksList(InfoBlocks)
    }

    @Get()
    public async getPublications() {
        return this.publicationRepository.findAll()
    }
    
}
    
