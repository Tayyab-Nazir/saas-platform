import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CostTrackingService } from './cost-tracking.service';
import { CostTrackingController } from './cost-tracking.controller';
import { CostAllocation } from './entities/cost-allocation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CostAllocation])],
  controllers: [CostTrackingController],
  providers: [CostTrackingService],
  exports: [CostTrackingService],
})
export class CostTrackingModule {}
