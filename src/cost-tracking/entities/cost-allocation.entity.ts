import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Tenant } from '../../tenants/entities/tenant.entity';

@Entity('cost_allocations')
@Index(['tenantId', 'period', 'resourceType'])
export class CostAllocation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  tenantId: string;

  @ManyToOne(() => Tenant, (tenant) => tenant.costAllocations)
  @JoinColumn({ name: 'tenantId' })
  tenant: Tenant;

  @Column()
  resourceType: string; // compute, storage, api_calls, etc.

  @Column()
  resourceId: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  cost: number;

  @Column()
  currency: string;

  @Column()
  period: string; // YYYY-MM format

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}
