import { Injectable } from '@nestjs/common';
import { ExtendContract } from './common/extend/extend.contract';
import { ExtendService } from './common/extend/extend.service';

@Injectable()
export class MainExtendService extends ExtendService implements ExtendContract {
  testExtendMain(): Promise<string> {
    return new Promise((resolve) => {
      resolve('Extend main test successful');
    });
  }
}
