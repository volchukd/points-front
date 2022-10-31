import {Body, Controller, Param, Put} from "@nestjs/common";
import {PublicationRepo} from "../infrastructure/publication.repo";


@Controller('publication')
export class PublicationController {
    constructor(private publicationRepository: PublicationRepo) {
    }

    @Put('/:publicationId/title')
    public async updatePublicationTitle(@Body() updatedTitle: string, @Param('publicationId') publicationId: string) {
        await this.publicationRepository.updateTitleById(publicationId, updatedTitle)
    }
}