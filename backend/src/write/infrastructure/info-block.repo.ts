import {INestApplication, Injectable} from "@nestjs/common";
import { InfoBlock, InfoBlockToContentEntity } from "@prisma/client";
import { JSONValue } from "postgres";
import { PrismaService } from "src/prisma-client/prisma.service";
import { InfoBlockModule } from "src/read/info-block/info-block.module";

@Injectable()
export class InfoBlockRepo {
    constructor(
        private prisma: PrismaService
    ) {}

    public async findAll(): Promise<InfoBlock[]>{ 
        return this.prisma.infoBlock.findMany()
    }

    public async createInfoBlock(infoBlock: InfoBlock){
        return this.prisma.infoBlock.create({data: infoBlock})
    }

    public async updateInfoBlocks(infoBlocks: InfoBlock[]){
        return this.prisma.infoBlock.updateMany({data:infoBlocks})
    }

    public async updateInfoBlockValue(infoBlockId: string, value: string){
        return this.prisma.infoBlock.update({where: {id: infoBlockId}, data:{value}})
    }

    public async getInfoBlockId(id: string){
        return this.prisma.infoBlock.findUnique({where: {id: id} })
    }

    public async deleteInfoBlockById(infoBlockId: string){
        return this.prisma.infoBlock.deleteMany({where: {id: infoBlockId}})
    }

    public async deleteInfoBlockFromSubTable(infoBlockId: string){
        return this.prisma.infoBlockToContentEntity.deleteMany({where: { id: infoBlockId } });
    }

}

