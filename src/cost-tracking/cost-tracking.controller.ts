import { Controller, Get, Post, Body, UseGuards, Query } from '@nestjs/common';
import { CostTrackingService } from './cost-tracking.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('cost-tracking')
@Controller('cost-tracking')
@ApiBearerAuth()
@UseGuards(TenantGuard)
export class CostTrackingController {
  constructor(private readonly costTrackingService: CostTrackingService) {}

  @Post('record')
  @ApiOperation({ summary: 'Record a cost' })
  recordCost(
    @TenantId() tenantId: string,
    @Body('resourceType') resourceType: string,
    @Body('resourceId') resourceId: string,
    @Body('cost') cost: number,
    @Body('period') period: string,
    @Body('metadata') metadata?: Record<string, any>,
  ) {
    return this.costTrackingService.recordCost(
      tenantId,
      resourceType,
      resourceId,
      cost,
      period,
      metadata,
    );
  }

  @Get('costs')
  @ApiOperation({ summary: 'Get tenant costs' })
  getCosts(
    @TenantId() tenantId: string,
    @Query('period') period: string,
  ) {
    return this.costTrackingService.getTenantCosts(tenantId, period);
  }

  @Get('total')
  @ApiOperation({ summary: 'Get total cost' })
  async getTotal(
    @TenantId() tenantId: string,
    @Query('period') period: string,
  ) {
    const total = await this.costTrackingService.getTotalCost(tenantId, period);
    return { total };
  }
}
