import {Injectable} from "@nestjs/common";
import { User } from "@prisma/client";
import { PrismaService } from "src/prisma-client/prisma.service";

@Injectable()
export class UserRepo {
    constructor(
        private prisma: PrismaService
    ) {}
}
