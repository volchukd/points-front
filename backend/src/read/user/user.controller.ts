import {Body, Controller, Delete, Get, Param, Post, Put} from "@nestjs/common";
import { User } from "@prisma/client";
import { InfoBlock } from "@prisma/client";
import { UserRepo } from "./user.repo";



@Controller('user')
export class UserController {
    constructor(private UserRepository: UserRepo) {
    }
    
}
    
