import { Module } from '@nestjs/common';
import { PrismaModule } from "src/prisma-client/prisma.module";

import { PublicationService } from './publication.service';

@Module({
  providers: [PublicationService],
  imports: [PrismaModule],
})
export class PublicationModule {}