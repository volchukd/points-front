import { Module } from '@nestjs/common';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { SubquestTemplateController } from '../../write/presentation/subquest-template.controller';
import { SubquestTemplateRepo } from '../../write/infrastructure/subquest-template.repo';
import { SubquestTemplateService } from './subquest-template.service';


@Module({
  controllers: [SubquestTemplateController],
  providers: [SubquestTemplateService, SubquestTemplateRepo],
  imports: [PrismaModule],
})
export class SubquestTemplateModule {}


