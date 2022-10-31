import { Module } from '@nestjs/common';
import {TypeOrmModule} from "@nestjs/typeorm";
import {TaskModule} from "./read/task/task.module";

@Module({
  imports: [
      TypeOrmModule.forRoot(),
      TaskModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
