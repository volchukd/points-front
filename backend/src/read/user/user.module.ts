import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { UserRepo } from './user.repo';

@Module({
  controllers: [UserController],
  providers: [UserService, UserRepo],
  imports: [PrismaModule],
})
export class UserModule {}