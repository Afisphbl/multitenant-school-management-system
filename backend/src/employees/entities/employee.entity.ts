import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/base.entity';
import { School } from '../../schools/entities/school.entity';

@Entity('teachers')
export class Teacher extends TenantBaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'full_name' })
  fullName: string;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  qualification: string;

  @Column({ name: 'employment_type', nullable: true })
  employmentType: string;

  @Column({ type: 'float', nullable: true })
  salary: number;

  @Column({ type: 'date', name: 'hire_date', nullable: true })
  hireDate: Date;

  @Column({ nullable: true })
  status: string;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;
}

@Entity('staff')
export class Staff extends TenantBaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  role: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ type: 'float', nullable: true })
  salary: number;

  @Column({ type: 'date', name: 'employment_date', nullable: true })
  employmentDate: Date;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;
}
