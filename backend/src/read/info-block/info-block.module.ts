import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {InfoBlockService} from "./info-block.service";
import {InfoBlockController} from "./info-block.controller";
import { InfoBlock } from "../entity/info-block.entity";


@Module(
    {imports: [TypeOrmModule.forFeature([InfoBlock])],
    providers: [InfoBlockService],
    controllers: [InfoBlockController]}
)
export class InfoBlockModule {}