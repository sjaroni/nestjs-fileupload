import { Controller, Get, Param, Response } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('files/:fileName')
  getFile(@Param('fileName') fileName: string, @Response() res) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.appService.getFileByName(fileName, res);
  }
}
