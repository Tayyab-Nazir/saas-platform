import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription, SubscriptionStatus } from './entities/subscription.entity';
import { Invoice, InvoiceStatus } from './entities/invoice.entity';
import { UsageRecord } from './entities/usage-record.entity';
import { PricingPlan } from './entities/pricing-plan.entity';

@Injectable()
export class BillingService {
  constructor(
    @InjectRepository(Subscription)
    private subscriptionRepository: Repository<Subscription>,
    @InjectRepository(Invoice)
    private invoiceRepository: Repository<Invoice>,
    @InjectRepository(UsageRecord)
    private usageRecordRepository: Repository<UsageRecord>,
    @InjectRepository(PricingPlan)
    private pricingPlanRepository: Repository<PricingPlan>,
  ) {}

  async createSubscription(
    tenantId: string,
    planId: string,
  ): Promise<Subscription> {
    const plan = await this.pricingPlanRepository.findOne({
      where: { id: planId },
    });

    if (!plan) {
      throw new NotFoundException(`Plan with ID ${planId} not found`);
    }

    const subscription = this.subscriptionRepository.create({
      tenantId,
      planId: plan.id,
      planName: plan.name,
      amount: plan.price,
      status: SubscriptionStatus.TRIAL,
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(
        Date.now() + 30 * 24 * 60 * 60 * 1000,
      ), // 30 days
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
      features: plan.features,
    });

    return this.subscriptionRepository.save(subscription);
  }

  async recordUsage(
    subscriptionId: string,
    metric: string,
    quantity: number,
  ): Promise<UsageRecord> {
    const usage = this.usageRecordRepository.create({
      subscriptionId,
      metric,
      quantity,
      timestamp: new Date(),
    });

    return this.usageRecordRepository.save(usage);
  }

  async getUsage(
    subscriptionId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<UsageRecord[]> {
    return this.usageRecordRepository
      .createQueryBuilder('usage')
      .where('usage.subscriptionId = :subscriptionId', { subscriptionId })
      .andWhere('usage.timestamp >= :startDate', { startDate })
      .andWhere('usage.timestamp <= :endDate', { endDate })
      .getMany();
  }

  async createInvoice(subscriptionId: string): Promise<Invoice> {
    const subscription = await this.subscriptionRepository.findOne({
      where: { id: subscriptionId },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found');
    }

    const invoice = this.invoiceRepository.create({
      tenantId: subscription.tenantId,
      subscriptionId,
      invoiceNumber: `INV-${Date.now()}`,
      amount: subscription.amount,
      tax: subscription.amount * 0.1, // 10% tax
      total: subscription.amount * 1.1,
      currency: 'USD',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      status: InvoiceStatus.OPEN,
      lineItems: [
        {
          description: `${subscription.planName} Subscription`,
          quantity: 1,
          unitPrice: subscription.amount,
          amount: subscription.amount,
        },
      ],
    });

    return this.invoiceRepository.save(invoice);
  }

  async getSubscription(tenantId: string): Promise<Subscription> {
    const subscription = await this.subscriptionRepository.findOne({
      where: { tenantId, status: SubscriptionStatus.ACTIVE },
    });

    if (!subscription) {
      throw new NotFoundException('Active subscription not found');
    }

    return subscription;
  }
}
