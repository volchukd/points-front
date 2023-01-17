import {
    Controller
  } from '@nestjs/common';
  import { UserService } from './read/user/user.service';
  import {  } from '@prisma/client';

  
  @Controller()
  export class AppController {
    constructor(
      private readonly userService: UserService) {}
}