import { Module } from '@nestjs/common';
import { InfoBlockService } from "./info-block.service";
import { InfoBlockController } from "./info-block.controller";
import { PrismaModule } from "src/prisma-client/prisma.module";
import { InfoBlockRepo } from './info-block.repo';

@Module({
  controllers: [InfoBlockController],
  providers: [InfoBlockService, InfoBlockRepo],
  imports: [PrismaModule],
})
export class InfoBlockModule {}
