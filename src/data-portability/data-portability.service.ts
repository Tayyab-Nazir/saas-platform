import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DataExport, ExportStatus, ExportFormat } from './entities/data-export.entity';
import { User } from '../users/entities/user.entity';
import { Subscription } from '../billing/entities/subscription.entity';
import { Invoice } from '../billing/entities/invoice.entity';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import * as crypto from 'crypto';

@Injectable()
export class DataPortabilityService {
  constructor(
    @InjectRepository(DataExport)
    private dataExportRepository: Repository<DataExport>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Subscription)
    private subscriptionRepository: Repository<Subscription>,
    @InjectRepository(Invoice)
    private invoiceRepository: Repository<Invoice>,
  ) {}

  async requestExport(
    tenantId: string,
    format: ExportFormat = ExportFormat.JSON,
    includedData?: string[],
  ): Promise<DataExport> {
    const exportRequest = this.dataExportRepository.create({
      tenantId,
      format,
      status: ExportStatus.PENDING,
      includedData: includedData || ['users', 'subscriptions', 'invoices'],
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    const saved = await this.dataExportRepository.save(exportRequest);

    // Process export asynchronously
    this.processExport(saved.id);

    return saved;
  }

  private async processExport(exportId: string): Promise<void> {
    const exportRequest = await this.dataExportRepository.findOne({
      where: { id: exportId },
    });

    if (!exportRequest) {
      return;
    }

    try {
      await this.dataExportRepository.update(exportId, {
        status: ExportStatus.PROCESSING,
      });

      const data = await this.collectData(exportRequest.tenantId, exportRequest.includedData);
      const fileContent = this.formatData(data, exportRequest.format);
      const filePath = await this.saveFile(exportRequest, fileContent);

      await this.dataExportRepository.update(exportId, {
        status: ExportStatus.COMPLETED,
        filePath,
        fileUrl: `/exports/${exportRequest.id}`,
        fileSize: Buffer.byteLength(fileContent),
      });
    } catch (error) {
      await this.dataExportRepository.update(exportId, {
        status: ExportStatus.FAILED,
      });
    }
  }

  private async collectData(tenantId: string, includedData: string[]): Promise<any> {
    const data: any = {};

    if (includedData.includes('users')) {
      data.users = await this.userRepository.find({ where: { tenantId } });
    }

    if (includedData.includes('subscriptions')) {
      data.subscriptions = await this.subscriptionRepository.find({
        where: { tenantId },
      });
    }

    if (includedData.includes('invoices')) {
      data.invoices = await this.invoiceRepository.find({ where: { tenantId } });
    }

    return data;
  }

  private formatData(data: any, format: ExportFormat): string {
    switch (format) {
      case ExportFormat.JSON:
        return JSON.stringify(data, null, 2);
      case ExportFormat.CSV:
        // Simplified CSV conversion
        return this.convertToCSV(data);
      case ExportFormat.SQL:
        return this.convertToSQL(data);
      default:
        return JSON.stringify(data);
    }
  }

  private convertToCSV(data: any): string {
    // Simplified CSV conversion
    return JSON.stringify(data);
  }

  private convertToSQL(data: any): string {
    // Simplified SQL dump
    return JSON.stringify(data);
  }

  private async saveFile(exportRequest: DataExport, content: string): Promise<string> {
    const exportDir = join(process.cwd(), 'exports');
    await mkdir(exportDir, { recursive: true });

    const filename = `${exportRequest.id}.${exportRequest.format}`;
    const filePath = join(exportDir, filename);

    await writeFile(filePath, content, 'utf-8');

    return filePath;
  }

  async getExport(exportId: string): Promise<DataExport> {
    const exportRequest = await this.dataExportRepository.findOne({
      where: { id: exportId },
    });

    if (!exportRequest) {
      throw new NotFoundException('Export not found');
    }

    return exportRequest;
  }

  async deleteData(tenantId: string): Promise<void> {
    // GDPR/CCPA compliance - delete all tenant data
    await this.userRepository.delete({ tenantId });
    await this.subscriptionRepository.delete({ tenantId });
    await this.invoiceRepository.delete({ tenantId });
  }
}
