import {Injectable} from "@nestjs/common";
import { InfoBlock } from "@prisma/client";
import { PrismaService } from "src/prisma-client/prisma.service";

@Injectable()
export class InfoBlockRepo {
    constructor(
        private prisma: PrismaService
    ) {}

    public async updateInfoBlock(infoBlocks: InfoBlock[]){
        return this.prisma.infoBlock.updateMany({data:infoBlocks})
    }

    public async getInfoBlockList(id: string[]){
        return this.prisma.infoBlock.findMany({where: {id: {in:id}}})
    }
}
