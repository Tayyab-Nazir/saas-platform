import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ObservabilityService } from './observability.service';
import { ObservabilityController } from './observability.controller';
import { SlaMetric } from './entities/sla-metric.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SlaMetric])],
  controllers: [ObservabilityController],
  providers: [ObservabilityService],
  exports: [ObservabilityService],
})
export class ObservabilityModule {}
