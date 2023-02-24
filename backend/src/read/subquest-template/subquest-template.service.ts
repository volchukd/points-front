import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-client/prisma.service';

@Injectable()
export class SubquestTemplateService {
  constructor(private prisma: PrismaService) {}

}


