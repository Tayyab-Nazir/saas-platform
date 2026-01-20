import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { OnboardingService } from './onboarding.service';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('onboarding')
@Controller('onboarding')
@ApiBearerAuth()
@UseGuards(TenantGuard)
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post('initialize')
  @ApiOperation({ summary: 'Initialize onboarding' })
  initialize(@TenantId() tenantId: string) {
    return this.onboardingService.initializeOnboarding(tenantId);
  }

  @Get('steps')
  @ApiOperation({ summary: 'Get onboarding steps' })
  getSteps(@TenantId() tenantId: string) {
    return this.onboardingService.getOnboardingSteps(tenantId);
  }

  @Post('steps/:stepKey/complete')
  @ApiOperation({ summary: 'Complete onboarding step' })
  completeStep(
    @TenantId() tenantId: string,
    @Param('stepKey') stepKey: string,
    @Body('data') data?: Record<string, any>,
  ) {
    return this.onboardingService.completeStep(tenantId, stepKey, data);
  }

  @Get('progress')
  @ApiOperation({ summary: 'Get onboarding progress' })
  async getProgress(@TenantId() tenantId: string) {
    const progress = await this.onboardingService.getProgress(tenantId);
    return { progress };
  }
}
