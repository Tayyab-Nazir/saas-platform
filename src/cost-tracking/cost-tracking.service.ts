import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CostAllocation } from './entities/cost-allocation.entity';

@Injectable()
export class CostTrackingService {
  constructor(
    @InjectRepository(CostAllocation)
    private costAllocationRepository: Repository<CostAllocation>,
  ) {}

  async recordCost(
    tenantId: string,
    resourceType: string,
    resourceId: string,
    cost: number,
    period: string,
    metadata?: Record<string, any>,
  ): Promise<CostAllocation> {
    const costAllocation = this.costAllocationRepository.create({
      tenantId,
      resourceType,
      resourceId,
      cost,
      currency: 'USD',
      period,
      metadata,
    });

    return this.costAllocationRepository.save(costAllocation);
  }

  async getTenantCosts(tenantId: string, period: string): Promise<CostAllocation[]> {
    return this.costAllocationRepository.find({
      where: { tenantId, period },
    });
  }

  async getTotalCost(tenantId: string, period: string): Promise<number> {
    const costs = await this.getTenantCosts(tenantId, period);
    return costs.reduce((total, cost) => total + parseFloat(cost.cost.toString()), 0);
  }

  async getCostByResourceType(
    tenantId: string,
    period: string,
    resourceType: string,
  ): Promise<number> {
    const costs = await this.costAllocationRepository.find({
      where: { tenantId, period, resourceType },
    });

    return costs.reduce((total, cost) => total + parseFloat(cost.cost.toString()), 0);
  }
}
