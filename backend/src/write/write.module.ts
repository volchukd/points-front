import {Module} from "@nestjs/common";
import { PrismaModule } from "src/prisma-client/prisma.module";



@Module({
  imports: [PrismaModule],
})
export class WriteModule {}
