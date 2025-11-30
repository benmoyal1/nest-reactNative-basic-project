import { Controller, Get, Param } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get('userTest')
  getUser(): string {
    return 'hey tester';
  }
  @Get('')
  findAll() {
    return [];
  }
  //
  @Get(':id') //users/:id
  getOne(@Param('id') id: string) {
    return { id };
  }
}
