import { DynamicModule, Module, Type } from '@nestjs/common';
import { GenericService } from './generic/generic.service';
import { GenericController } from './generic/generic.controller';
import { GenericContract } from './generic/generic.contract';
import { EXTEND_SERVICE, GENERIC_SERVICE } from './tokens';
import { ExtendContract } from './extend/extend.contract';
import { ExtendService } from './extend/extend.service';
import { ExtendController } from './extend/extend.controller';

export interface CommonModuleOptions {
  useGenericService?: Type<GenericContract>;
  useExtendService?: Type<ExtendContract>;
  withExtendController?: boolean;
}

@Module({})
export class CommonModule {
  static register(
    options: CommonModuleOptions = {
      useGenericService: GenericService,
      useExtendService: ExtendService,
      withExtendController: true,
    },
  ): DynamicModule {
    return {
      module: CommonModule,
      controllers: options.withExtendController
        ? [GenericController, ExtendController]
        : [GenericController],
      providers: [
        {
          provide: GENERIC_SERVICE,
          useClass: options.useGenericService || GenericService,
        },
        { provide: GenericContract, useExisting: GENERIC_SERVICE },
        {
          provide: EXTEND_SERVICE,
          useClass: options.useExtendService || ExtendService,
        },
        { provide: ExtendContract, useExisting: EXTEND_SERVICE },
      ],
      exports: [
        GENERIC_SERVICE,
        GenericContract,
        EXTEND_SERVICE,
        ExtendContract,
      ],
    };
  }
}
