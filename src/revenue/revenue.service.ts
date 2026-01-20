import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RevenueMetric } from './entities/revenue-metric.entity';
import { Subscription, SubscriptionStatus } from '../billing/entities/subscription.entity';
import { Invoice } from '../billing/entities/invoice.entity';

@Injectable()
export class RevenueService {
  constructor(
    @InjectRepository(RevenueMetric)
    private revenueMetricRepository: Repository<RevenueMetric>,
    @InjectRepository(Subscription)
    private subscriptionRepository: Repository<Subscription>,
    @InjectRepository(Invoice)
    private invoiceRepository: Repository<Invoice>,
  ) {}

  async calculateMRR(tenantId: string, period: string): Promise<number> {
    const subscriptions = await this.subscriptionRepository.find({
      where: { tenantId, status: SubscriptionStatus.ACTIVE },
    });

    let mrr = 0;
    for (const sub of subscriptions) {
      if (sub.billingCycle === 'monthly') {
        mrr += parseFloat(sub.amount.toString());
      } else if (sub.billingCycle === 'yearly') {
        mrr += parseFloat(sub.amount.toString()) / 12;
      }
    }

    // Store metric
    await this.revenueMetricRepository.save({
      tenantId,
      metricType: 'MRR',
      value: mrr,
      period,
    });

    return mrr;
  }

  async calculateARR(tenantId: string, period: string): Promise<number> {
    const mrr = await this.calculateMRR(tenantId, period);
    const arr = mrr * 12;

    await this.revenueMetricRepository.save({
      tenantId,
      metricType: 'ARR',
      value: arr,
      period,
    });

    return arr;
  }

  async calculateNRR(tenantId: string, period: string): Promise<number> {
    // NRR = (Starting MRR + Expansion - Contraction - Churn) / Starting MRR
    // Simplified calculation
    const startingMRR = await this.calculateMRR(tenantId, period);
    const expansion = 0; // Calculate from upgrades
    const contraction = 0; // Calculate from downgrades
    const churn = 0; // Calculate from cancellations

    const nrr = ((startingMRR + expansion - contraction - churn) / startingMRR) * 100;

    await this.revenueMetricRepository.save({
      tenantId,
      metricType: 'NRR',
      value: nrr,
      period,
    });

    return nrr;
  }

  async calculateLTV(tenantId: string): Promise<number> {
    // LTV = Average Revenue Per User * Gross Margin % / Churn Rate
    // Simplified calculation
    const avgRevenue = 100; // Calculate from actual data
    const grossMargin = 0.8; // 80%
    const churnRate = 0.05; // 5%

    const ltv = (avgRevenue * grossMargin) / churnRate;

    return ltv;
  }

  async getRevenueMetrics(tenantId: string, period: string) {
    return this.revenueMetricRepository.find({
      where: { tenantId, period },
    });
  }
}
