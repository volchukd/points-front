import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from '../../write/presentation/user.controller';
import { PrismaModule } from "src/prisma-client/prisma.module";
import { UserRepo } from '../../write/infrastructure/user.repo';

@Module({
  controllers: [UserController],
  providers: [UserService, UserRepo],
  imports: [PrismaModule],
})
export class UserModule {}