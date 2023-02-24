import { Module } from '@nestjs/common';
import { RubricController } from '../../write/presentation/rubric.controller';
import { RubricService } from './rubric.service';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { RubricRepo } from '../../write/infrastructure/rubric.repo';


@Module({
  controllers: [RubricController],
  providers: [RubricService, RubricRepo],
  imports: [PrismaModule],
})
export class RubricModule {}
