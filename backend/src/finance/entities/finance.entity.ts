import { Entity, PrimaryGeneratedColumn, Column, Unique, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity, BaseEntity } from '../../common/entities/base.entity';
import { School } from '../../schools/entities/school.entity';
import { User } from '../../users/entities/user.entity';

@Entity('salary_payments')
@Unique(['employeeId', 'employeeType', 'paymentMonth'])
export class SalaryPayment extends TenantBaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'employee_id' })
  employeeId: number;

  @Column({ name: 'employee_type' })
  employeeType: string;

  @Column({ type: 'float' })
  amount: number;

  @Column({ name: 'payment_month' })
  paymentMonth: string;

  @Column({ type: 'date', name: 'payment_date' })
  paymentDate: Date;

  @Column({ nullable: true })
  status: string;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;
}

@Entity('audit_logs')
export class AuditLog extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', nullable: true })
  userId: number;

  @Column()
  action: string;

  @Column({ nullable: true })
  resource: string;

  @Column({ name: 'resource_id', nullable: true })
  resourceId: number;

  @Column({ nullable: true })
  details: string;

  @Column({ name: 'school_id', nullable: true })
  schoolId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;
}
