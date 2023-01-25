import { Module } from '@nestjs/common';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { TaskTemplateController } from './task-template.controller';
import { TaskTemplateRepo } from './task-template.repo';
import { TaskTemplateService } from './task-template.service';


@Module({
  controllers: [TaskTemplateController],
  providers: [TaskTemplateService, TaskTemplateRepo],
  imports: [PrismaModule],
})
export class TaskTemplateModule {}

