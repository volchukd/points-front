import { Module } from '@nestjs/common';
import { StageTemplateController } from '../../write/presentation/stage-template.controller';
import { StageTemplateService } from './stage-template.service';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { StageTemplateRepo } from '../../write/infrastructure/stage-template.repo';


@Module({
  controllers: [StageTemplateController],
  providers: [StageTemplateService, StageTemplateRepo],
  imports: [PrismaModule],
})
export class StageTemplateModule {}


