import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingService } from './billing.service';
import { BillingController } from './billing.controller';
import { Subscription } from './entities/subscription.entity';
import { Invoice } from './entities/invoice.entity';
import { UsageRecord } from './entities/usage-record.entity';
import { PricingPlan } from './entities/pricing-plan.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Subscription,
      Invoice,
      UsageRecord,
      PricingPlan,
    ]),
  ],
  controllers: [BillingController],
  providers: [BillingService],
  exports: [BillingService],
})
export class BillingModule {}
