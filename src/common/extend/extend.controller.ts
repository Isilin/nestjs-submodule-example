import { Controller, Get, Inject } from '@nestjs/common';
import { EXTEND_SERVICE } from '../tokens';
import { ExtendContract } from './extend.contract';

@Controller('extend')
export class ExtendController {
  constructor(
    @Inject(EXTEND_SERVICE) protected readonly service: ExtendContract,
  ) {}

  @Get('common')
  testExtendCommon(): Promise<string> {
    return this.service.testExtendCommon();
  }
}
