import {Controller} from "@nestjs/common";
import {InfoBlockService} from "./info-block.service";


@Controller()
export class InfoBlockController {
    constructor(private infoBlockService: InfoBlockService) {
    }
}