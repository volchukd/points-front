import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {Task} from "../read/task/task.entity";
import {InfoBlock} from "../read/info-block/info-block.entity";
import {Publication} from "../read/publication/publication.entity";


@Module({
    imports: [TypeOrmModule.forFeature([Task, InfoBlock, Publication])]
})
export class WriteModule {}