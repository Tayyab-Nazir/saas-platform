import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OnboardingStep, OnboardingStepStatus } from './entities/onboarding-step.entity';

@Injectable()
export class OnboardingService {
  private readonly defaultSteps = [
    'welcome',
    'profile_setup',
    'subscription_selection',
    'first_integration',
    'team_invitation',
  ];

  constructor(
    @InjectRepository(OnboardingStep)
    private onboardingStepRepository: Repository<OnboardingStep>,
  ) {}

  async initializeOnboarding(tenantId: string): Promise<OnboardingStep[]> {
    const steps = this.defaultSteps.map((stepKey) =>
      this.onboardingStepRepository.create({
        tenantId,
        stepKey,
        status: stepKey === 'welcome' ? OnboardingStepStatus.IN_PROGRESS : OnboardingStepStatus.PENDING,
      }),
    );

    return this.onboardingStepRepository.save(steps);
  }

  async getOnboardingSteps(tenantId: string): Promise<OnboardingStep[]> {
    return this.onboardingStepRepository.find({
      where: { tenantId },
      order: { createdAt: 'ASC' },
    });
  }

  async completeStep(
    tenantId: string,
    stepKey: string,
    data?: Record<string, any>,
  ): Promise<OnboardingStep> {
    const step = await this.onboardingStepRepository.findOne({
      where: { tenantId, stepKey } as any,
    });

    if (!step) {
      throw new Error('Step not found');
    }

    step.status = OnboardingStepStatus.COMPLETED;
    step.completedAt = new Date();
    if (data) {
      step.data = data;
    }

    // Activate next step
    const nextStepKey = this.getNextStep(stepKey);
    const nextStep = nextStepKey
      ? await this.onboardingStepRepository.findOne({
          where: {
            tenantId,
            stepKey: nextStepKey,
          } as any,
        })
      : null;

    if (nextStep && nextStep.status === OnboardingStepStatus.PENDING) {
      nextStep.status = OnboardingStepStatus.IN_PROGRESS;
      await this.onboardingStepRepository.save(nextStep);
    }

    return this.onboardingStepRepository.save(step);
  }

  private getNextStep(currentStep: string): string | null {
    const currentIndex = this.defaultSteps.indexOf(currentStep);
    if (currentIndex < this.defaultSteps.length - 1) {
      return this.defaultSteps[currentIndex + 1];
    }
    return null;
  }

  async getProgress(tenantId: string): Promise<number> {
    const steps = await this.getOnboardingSteps(tenantId);
    const completed = steps.filter(
      (s) => s.status === OnboardingStepStatus.COMPLETED,
    ).length;

    return (completed / steps.length) * 100;
  }
}
