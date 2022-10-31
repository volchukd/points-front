import { Module } from '@nestjs/common';
import {TypeOrmModule} from "@nestjs/typeorm";
import {TaskModule} from "./read/task/task.module";
import {WriteModule} from "./write/write.module";
import {InfoBlockModule} from "./read/info-block/info-block.module";
import {Task} from "./read/task/task.entity";
import {InfoBlock} from "./read/info-block/info-block.entity";

@Module({
  imports: [
      TypeOrmModule.forRoot(),
      TaskModule,
      WriteModule,
      InfoBlockModule,
  ],
})
export class AppModule {}
