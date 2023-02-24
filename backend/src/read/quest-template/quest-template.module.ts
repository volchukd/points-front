import { Module } from '@nestjs/common';
import { QuestTemplateService } from './quest-template.service';
import { QuestTemplateController } from '../../write/presentation/quest-template.controller';
import { QuestTemplateRepo } from '../../write/infrastructure/quest-template.repo';
import { PrismaModule } from "src/prisma-client/prisma.module";

@Module({
  controllers: [QuestTemplateController],
  providers: [QuestTemplateService, QuestTemplateRepo],
  imports: [PrismaModule],
})
export class QuestTemplateModule {}
