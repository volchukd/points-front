import {Body, Controller, Delete, Get, Param, Post, Put} from "@nestjs/common";
import {PublicationRepo} from "../infrastructure/publication.repo";
import { Publication } from "src/read/publication/publication.entity";
import { ManyToMany } from "typeorm";
import { InfoBlock } from "src/read/info-block/info-block.entity";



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

    @Get('/:publicationsId')
    public async getPublications(@Body() publicationsId: string[]) {
        await this.publicationRepository.getPublications(publicationsId)
    }

    @Put()
    public async updateInfoBlocksList(@Body() InfoBlocks: InfoBlock[]) {
        await this.publicationRepository.updateInfoBlocksList(InfoBlocks)
    }
    
}
    
