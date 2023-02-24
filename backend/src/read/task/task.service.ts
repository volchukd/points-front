import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-client/prisma.service';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  // CRUD operations
}