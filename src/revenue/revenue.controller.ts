import { Controller, Get, Post, Param, UseGuards, Query } from '@nestjs/common';
import { RevenueService } from './revenue.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('revenue')
@Controller('revenue')
@ApiBearerAuth()
@UseGuards(TenantGuard)
export class RevenueController {
  constructor(private readonly revenueService: RevenueService) {}

  @Get('mrr')
  @ApiOperation({ summary: 'Calculate MRR' })
  async getMRR(
    @TenantId() tenantId: string,
    @Query('period') period: string,
  ) {
    const mrr = await this.revenueService.calculateMRR(tenantId, period);
    return { mrr };
  }

  @Get('arr')
  @ApiOperation({ summary: 'Calculate ARR' })
  async getARR(
    @TenantId() tenantId: string,
    @Query('period') period: string,
  ) {
    const arr = await this.revenueService.calculateARR(tenantId, period);
    return { arr };
  }

  @Get('nrr')
  @ApiOperation({ summary: 'Calculate NRR' })
  async getNRR(
    @TenantId() tenantId: string,
    @Query('period') period: string,
  ) {
    const nrr = await this.revenueService.calculateNRR(tenantId, period);
    return { nrr };
  }

  @Get('ltv')
  @ApiOperation({ summary: 'Calculate LTV' })
  async getLTV(@TenantId() tenantId: string) {
    const ltv = await this.revenueService.calculateLTV(tenantId);
    return { ltv };
  }

  @Get('metrics')
  @ApiOperation({ summary: 'Get all revenue metrics' })
  async getMetrics(
    @TenantId() tenantId: string,
    @Query('period') period: string,
  ) {
    return this.revenueService.getRevenueMetrics(tenantId, period);
  }
}
