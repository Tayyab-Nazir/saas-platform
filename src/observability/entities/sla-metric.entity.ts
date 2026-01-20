import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('sla_metrics')
@Index(['tenantId', 'period', 'metricType'])
export class SlaMetric {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  tenantId: string | null;

  @Column()
  metricType: string; // uptime, response_time, error_rate

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  value: number;

  @Column()
  period: string; // YYYY-MM-DD format

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  target: number;

  @Column({ type: 'boolean', default: false })
  breached: boolean;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}
