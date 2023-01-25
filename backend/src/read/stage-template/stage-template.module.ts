import { Module } from '@nestjs/common';
import { StageTemplateController } from './stage-template.controller';
import { StageTemplateService } from './stage-template.service';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { StageTemplateRepo } from './stage-template.repo';


@Module({
  controllers: [StageTemplateController],
  providers: [StageTemplateService, StageTemplateRepo],
  imports: [PrismaModule],
})
export class StageTemplateModule {}


