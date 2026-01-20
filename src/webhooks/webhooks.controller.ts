import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('webhooks')
@Controller('webhooks')
@ApiBearerAuth()
@UseGuards(TenantGuard)
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a webhook' })
  create(
    @TenantId() tenantId: string,
    @Body('url') url: string,
    @Body('events') events: string[],
  ) {
    return this.webhooksService.create(tenantId, url, events);
  }

  @Get()
  @ApiOperation({ summary: 'Get all webhooks' })
  findAll(@TenantId() tenantId: string) {
    return this.webhooksService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get webhook by ID' })
  findOne(@Param('id') id: string) {
    return this.webhooksService.findOne(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update webhook status' })
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.webhooksService.updateStatus(id, status as any);
  }
}
