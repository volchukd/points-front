import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {InfoBlock} from "./info-block.entity";
import {InfoBlockService} from "./info-block.service";
import {InfoBlockController} from "./info-block.controller";


@Module(
    {imports: [TypeOrmModule.forFeature([InfoBlock])],
    providers: [InfoBlockService],
    controllers: [InfoBlockController]}
)
export class InfoBlockModule {}