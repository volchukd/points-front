import { Module } from '@nestjs/common';
import {TaskModule} from "./read/task/task.module";
import {WriteModule} from "./write/write.module";
import { UserModule } from './read/user/user.module';
import { PublicationModule } from './read/publication/publication.module';
import { RubricModule } from './write/presentation/rubric.module';
import { InfoBlockModule } from './read/info-block/info-block.module';
import {PrismaModule} from "./prisma-client/prisma.module" //???????????




@Module({
  imports: [
      // TypeOrmModule.forRoot({type: 'postgres',
      //     host: process.env.TYPEORM_HOST || '127.0.0.1',
      //     port: 5432,
      //     username: process.env.TYPEORM_USERNAME,
      //     password: process.env.TYPEORM_PASSWORD,
      //     database: process.env.TYPEORM_DATABASE,
      //     entities: ['dist/**/*.entity{.ts,.js}'],
      //     synchronize: false,
      //     migrationsTableName: 'migrations',
      //     migrations: ['src/migrations/*.js'],
      //     migrationsRun: false,}),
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
