import { Injectable } from '@nestjs/common';
import { GenericContract } from './common/generic/generic.contract';

@Injectable()
export class MainGenericService implements GenericContract {
  testGeneric(): Promise<string> {
    return new Promise((resolve) => {
      resolve('Generic test successful');
    });
  }
}
