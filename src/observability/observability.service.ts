import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SlaMetric } from './entities/sla-metric.entity';

@Injectable()
export class ObservabilityService {
  constructor(
    @InjectRepository(SlaMetric)
    private slaMetricRepository: Repository<SlaMetric>,
  ) {}

  async recordMetric(
    tenantId: string | null,
    metricType: string,
    value: number,
    target: number,
    period: string,
  ): Promise<SlaMetric> {
    const metric = this.slaMetricRepository.create({
      tenantId: tenantId ?? undefined,
      metricType,
      value,
      target,
      period,
      breached: value < target,
    });

    return this.slaMetricRepository.save(metric);
  }

  async getUptime(tenantId: string | null, period: string): Promise<number> {
    const metrics = await this.slaMetricRepository.find({
      where: { tenantId: tenantId ?? undefined, metricType: 'uptime', period },
    });

    if (metrics.length === 0) return 100;

    const avgUptime = metrics.reduce((sum, m) => sum + parseFloat(m.value.toString()), 0) / metrics.length;
    return avgUptime;
  }

  async getSlaMetrics(tenantId: string | null, period: string) {
    return this.slaMetricRepository.find({
      where: { tenantId: tenantId ?? undefined, period },
    });
  }

  async checkSlaBreach(tenantId: string | null, period: string): Promise<boolean> {
    const metrics = await this.slaMetricRepository.find({
      where: { tenantId: tenantId ?? undefined, period, breached: true },
    });

    return metrics.length > 0;
  }
}
