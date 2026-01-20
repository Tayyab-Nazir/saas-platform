import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog, AuditAction } from './entities/audit-log.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  async log(
    tenantId: string,
    userId: string | null,
    action: AuditAction,
    resourceType: string,
    resourceId: string | null,
    changes?: Record<string, any>,
    metadata?: Record<string, any>,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<AuditLog> {
    const log = this.auditLogRepository.create({
      tenantId,
      userId: userId || undefined,
      action,
      resourceType,
      resourceId: resourceId || undefined,
      changes,
      metadata,
      ipAddress,
      userAgent,
    });

    return this.auditLogRepository.save(log);
  }

  async getLogs(
    tenantId: string,
    resourceType?: string,
    userId?: string,
  ): Promise<AuditLog[]> {
    const where: any = { tenantId };
    if (resourceType) {
      where.resourceType = resourceType;
    }
    if (userId) {
      where.userId = userId;
    }

    return this.auditLogRepository.find({
      where,
      order: { createdAt: 'DESC' },
      take: 100,
    });
  }
}
