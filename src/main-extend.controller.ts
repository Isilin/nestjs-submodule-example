import { Controller, Get } from '@nestjs/common';
import { ExtendController } from './common/extend/extend.controller';
import { MainExtendService } from './main-extend.service';

@Controller('extend')
export class MainExtendController extends ExtendController {
  constructor(protected readonly service: MainExtendService) {
    super(service);
  }

  @Get('main')
  testExtendMain(): Promise<string> {
    return this.service.testExtendMain();
  }
}
