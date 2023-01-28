import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from '../../write/presentation/task.controller';
import { PrismaModule } from "src/prisma-client/prisma.module";

@Module({
  controllers: [TaskController],
  providers: [TaskService],
  imports: [PrismaModule],
})
export class TaskModule {}