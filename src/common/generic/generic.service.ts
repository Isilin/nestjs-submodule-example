import { Injectable } from '@nestjs/common';
import { GenericContract } from './generic.contract';

@Injectable()
export class GenericService implements GenericContract {
  testGeneric(): Promise<string> {
    throw new Error('Method not implemented.');
  }
}
