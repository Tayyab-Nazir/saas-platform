import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { BillingService } from './billing.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('billing')
@Controller('billing')
@ApiBearerAuth()
@UseGuards(TenantGuard)
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Post('subscriptions')
  @ApiOperation({ summary: 'Create a new subscription' })
  createSubscription(
    @TenantId() tenantId: string,
    @Body('planId') planId: string,
  ) {
    return this.billingService.createSubscription(tenantId, planId);
  }

  @Get('subscriptions')
  @ApiOperation({ summary: 'Get current subscription' })
  getSubscription(@TenantId() tenantId: string) {
    return this.billingService.getSubscription(tenantId);
  }

  @Post('usage')
  @ApiOperation({ summary: 'Record usage' })
  recordUsage(
    @Body('subscriptionId') subscriptionId: string,
    @Body('metric') metric: string,
    @Body('quantity') quantity: number,
  ) {
    return this.billingService.recordUsage(subscriptionId, metric, quantity);
  }

  @Get('usage')
  @ApiOperation({ summary: 'Get usage records' })
  getUsage(
    @Query('subscriptionId') subscriptionId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.billingService.getUsage(
      subscriptionId,
      new Date(startDate),
      new Date(endDate),
    );
  }

  @Post('invoices')
  @ApiOperation({ summary: 'Create invoice' })
  createInvoice(@Body('subscriptionId') subscriptionId: string) {
    return this.billingService.createInvoice(subscriptionId);
  }
}
