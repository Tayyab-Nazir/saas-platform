import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Webhook, WebhookStatus } from './entities/webhook.entity';
import { WebhookEvent, WebhookEventStatus } from './entities/webhook-event.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';
import * as crypto from 'crypto';

@Injectable()
export class WebhooksService {
  constructor(
    @InjectRepository(Webhook)
    private webhookRepository: Repository<Webhook>,
    @InjectRepository(WebhookEvent)
    private webhookEventRepository: Repository<WebhookEvent>,
    private eventEmitter: EventEmitter2,
  ) {}

  async create(tenantId: string, url: string, events: string[]): Promise<Webhook> {
    const secret = crypto.randomBytes(32).toString('hex');

    const webhook = this.webhookRepository.create({
      tenantId,
      url,
      events,
      secret,
      status: WebhookStatus.ACTIVE,
    });

    return this.webhookRepository.save(webhook);
  }

  async trigger(tenantId: string, eventType: string, payload: any): Promise<void> {
    const webhooks = await this.webhookRepository
      .createQueryBuilder('webhook')
      .where('webhook.tenantId = :tenantId', { tenantId })
      .andWhere('webhook.status = :status', { status: WebhookStatus.ACTIVE })
      .andWhere(':eventType = ANY(webhook.events)', { eventType })
      .getMany();

    for (const webhook of webhooks) {
      await this.sendWebhook(webhook, eventType, payload);
    }
  }

  private async sendWebhook(
    webhook: Webhook,
    eventType: string,
    payload: any,
  ): Promise<void> {
    const event = this.webhookEventRepository.create({
      webhookId: webhook.id,
      eventType,
      payload,
      status: WebhookEventStatus.PENDING,
    });

    await this.webhookEventRepository.save(event);

    // In production, use a queue system like Bull
    try {
      const signature = this.generateSignature(JSON.stringify(payload), webhook.secret);
      
      // Emit event for async processing
      this.eventEmitter.emit('webhook.send', {
        webhook,
        event,
        signature,
        payload,
      });
    } catch (error) {
      event.status = WebhookEventStatus.FAILED;
      event.response = error.message;
      await this.webhookEventRepository.save(event);
    }
  }

  private generateSignature(payload: string, secret: string): string {
    return crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');
  }

  async findAll(tenantId: string): Promise<Webhook[]> {
    return this.webhookRepository.find({ where: { tenantId } });
  }

  async findOne(id: string): Promise<Webhook> {
    const webhook = await this.webhookRepository.findOne({ where: { id } });
    if (!webhook) {
      throw new NotFoundException('Webhook not found');
    }
    return webhook;
  }

  async updateStatus(id: string, status: WebhookStatus): Promise<Webhook> {
    await this.webhookRepository.update(id, { status });
    return this.findOne(id);
  }
}
