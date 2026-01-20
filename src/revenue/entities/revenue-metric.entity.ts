import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('revenue_metrics')
@Index(['tenantId', 'period', 'metricType'])
export class RevenueMetric {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  tenantId: string;

  @Column()
  metricType: string; // MRR, ARR, NRR, LTV, CAC

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  value: number;

  @Column()
  period: string; // YYYY-MM format

  @Column({ type: 'jsonb', nullable: true })
  breakdown: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}
