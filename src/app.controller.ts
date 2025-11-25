import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get('/test/:url')
  test(@Param('url') url: string) {
    return this.appService.test(url);
  }
}
