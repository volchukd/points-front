import {Module} from "@nestjs/common";
import { PrismaModule } from "src/prisma-client/prisma.module";
import { PublicationRepo } from "./infrastructure/publication.repo";
import { QuestTemplateRepo } from "./infrastructure/quest-template.repo";
import { StageTemplateRepo } from "./infrastructure/stage-template.repo";
import { SubquestTemplateRepo } from "./infrastructure/subquest-template.repo";
import { TaskTemplateRepo } from "./infrastructure/task-template.repo";
import { TaskRepo } from "./infrastructure/task.repo";
import { UserRepo } from "./infrastructure/user.repo";
import { PublicationController } from "./presentation/publication.controller";
import { QuestTemplateController } from "./presentation/quest-template.controller";
import { StageTemplateController } from "./presentation/stage-template.controller";
import { SubquestTemplateController } from "./presentation/subquest-template.controller";
import { TaskTemplateController } from "./presentation/task-template.controller";
import { TaskController } from "./presentation/task.controller";
import { UserController } from "./presentation/user.controller";



@Module({
  imports: [PrismaModule],
  controllers: [PublicationController, 
    QuestTemplateController,
    StageTemplateController, 
    SubquestTemplateController,
    TaskController, 
    TaskTemplateController, 
    UserController],
  providers: [PublicationRepo, 
    QuestTemplateRepo,
    StageTemplateRepo,
    SubquestTemplateRepo,
    TaskRepo,
    TaskTemplateRepo,
    UserRepo]
})
export class WriteModule {}
