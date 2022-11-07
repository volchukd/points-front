import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {Task} from "../read/entity/task.entity";
import { InfoBlock } from "src/read/entity/info-block.entity";
import { Publication } from "src/read/entity/publication.entity";


@Module({
    imports: [TypeOrmModule.forFeature([Task, InfoBlock, Publication])]
})
export class WriteModule {}