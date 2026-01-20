import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataPortabilityService } from './data-portability.service';
import { DataPortabilityController } from './data-portability.controller';
import { DataExport } from './entities/data-export.entity';
import { User } from '../users/entities/user.entity';
import { Subscription } from '../billing/entities/subscription.entity';
import { Invoice } from '../billing/entities/invoice.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DataExport,
      User,
      Subscription,
      Invoice,
    ]),
  ],
  controllers: [DataPortabilityController],
  providers: [DataPortabilityService],
  exports: [DataPortabilityService],
})
export class DataPortabilityModule {}
