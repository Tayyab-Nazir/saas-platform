import {
  Controller,
  Get,
  Post,
  Param,
  Delete,
  Body,
  UseGuards,
} from '@nestjs/common';
import { DataPortabilityService } from './data-portability.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ExportFormat } from './entities/data-export.entity';

@ApiTags('data-portability')
@Controller('data-portability')
@ApiBearerAuth()
@UseGuards(TenantGuard)
export class DataPortabilityController {
  constructor(
    private readonly dataPortabilityService: DataPortabilityService,
  ) {}

  @Post('export')
  @ApiOperation({ summary: 'Request data export' })
  requestExport(
    @TenantId() tenantId: string,
    @Body('format') format: ExportFormat,
    @Body('includedData') includedData?: string[],
  ) {
    return this.dataPortabilityService.requestExport(tenantId, format, includedData);
  }

  @Get('export/:id')
  @ApiOperation({ summary: 'Get export status' })
  getExport(@Param('id') id: string) {
    return this.dataPortabilityService.getExport(id);
  }

  @Delete('delete')
  @ApiOperation({ summary: 'Delete all tenant data (GDPR/CCPA)' })
  deleteData(@TenantId() tenantId: string) {
    return this.dataPortabilityService.deleteData(tenantId);
  }
}
