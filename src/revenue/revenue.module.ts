import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RevenueService } from './revenue.service';
import { RevenueController } from './revenue.controller';
import { RevenueMetric } from './entities/revenue-metric.entity';
import { Subscription } from '../billing/entities/subscription.entity';
import { Invoice } from '../billing/entities/invoice.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([RevenueMetric, Subscription, Invoice]),
  ],
  controllers: [RevenueController],
  providers: [RevenueService],
  exports: [RevenueService],
})
export class RevenueModule {}
