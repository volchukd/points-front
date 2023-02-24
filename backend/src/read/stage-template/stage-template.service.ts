import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-client/prisma.service';

@Injectable()
export class StageTemplateService {
  constructor(private prisma: PrismaService) {}

}


