import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('files/:fileName')
  getFile(@Param('fileName') fileName: string) {
    return this.appService.getFileByName(fileName);
  }
}
