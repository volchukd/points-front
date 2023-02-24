import {Injectable} from "@nestjs/common";
import { InfoBlock } from "@prisma/client";
import { PrismaService } from "src/prisma-client/prisma.service";
import { InfoBlockModule } from "src/read/info-block/info-block.module";

@Injectable()
export class InfoBlockRepo {
    constructor(
        private prisma: PrismaService
    ) {}

    public async updateInfoBlock(infoBlocks: InfoBlock[]){
        return this.prisma.infoBlock.updateMany({data:infoBlocks})
    }

    public async getInfoBlockId(id: string){
        return this.prisma.infoBlock.findUnique({where: {id: id} })
    }
}

