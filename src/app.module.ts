import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { MainGenericService } from './main-generic.service';
import { MainExtendController } from './main-extend.controller';
import { MainExtendService } from './main-extend.service';

@Module({
  imports: [
    CommonModule.register({
      useGenericService: MainGenericService,
      useExtendService: MainExtendService,
      withExtendController: false,
    }),
  ],
  controllers: [AppController, MainExtendController],
  providers: [AppService],
})
export class AppModule {}
