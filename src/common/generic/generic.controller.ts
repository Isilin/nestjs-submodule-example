import { Controller, Get, Inject } from '@nestjs/common';
import { GENERIC_SERVICE } from '../tokens';
import { GenericService } from './generic.service';

@Controller('generic')
export class GenericController {
  constructor(
    @Inject(GENERIC_SERVICE) private readonly service: GenericService,
  ) {}

  @Get()
  testGeneric(): Promise<string> {
    return this.service.testGeneric();
  }
}
