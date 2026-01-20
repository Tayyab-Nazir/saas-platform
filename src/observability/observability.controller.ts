import { Controller, Get, Post, Body, UseGuards, Query } from '@nestjs/common';
import { ObservabilityService } from './observability.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('observability')
@Controller('observability')
@ApiBearerAuth()
export class ObservabilityController {
  constructor(private readonly observabilityService: ObservabilityService) {}

  @Post('metrics')
  @ApiOperation({ summary: 'Record SLA metric' })
  recordMetric(
    @Body('tenantId') tenantId: string | null,
    @Body('metricType') metricType: string,
    @Body('value') value: number,
    @Body('target') target: number,
    @Body('period') period: string,
  ) {
    return this.observabilityService.recordMetric(
      tenantId,
      metricType,
      value,
      target,
      period,
    );
  }

  @Get('uptime')
  @ApiOperation({ summary: 'Get uptime percentage' })
  async getUptime(
    @Query('tenantId') tenantId: string | null,
    @Query('period') period: string,
  ) {
    const uptime = await this.observabilityService.getUptime(tenantId, period);
    return { uptime };
  }

  @Get('sla')
  @ApiOperation({ summary: 'Get SLA metrics' })
  getSla(
    @Query('tenantId') tenantId: string | null,
    @Query('period') period: string,
  ) {
    return this.observabilityService.getSlaMetrics(tenantId, period);
  }
}
