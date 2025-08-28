import { Injectable } from '@nestjs/common';
import { ExtendContract } from './extend.contract';

@Injectable()
export class ExtendService implements ExtendContract {
  testExtendCommon(): Promise<string> {
    return new Promise((resolve) => {
      resolve('Extend common test successful');
    });
  }
}
