import { Module } from '@nestjs/common';
import {TaskModule} from "./read/task/task.module";
import {WriteModule} from "./write/write.module";
import { UserModule } from './read/user/user.module';
import { PublicationModule } from './read/publication/publication.module';
import { RubricModule } from './write/presentation/rubric.module';
import { InfoBlockModule } from './read/info-block/info-block.module';
import {PrismaModule} from "./prisma-client/prisma.module" 




@Module({
  imports: [
      TaskModule,
      WriteModule,
      InfoBlockModule,
      PublicationModule,
      RubricModule,
      UserModule,
      PrismaModule
  ], 
})
export class AppModule {}
