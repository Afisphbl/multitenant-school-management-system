import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { School } from '../../schools/entities/school.entity';

export enum UserRole {
  MINISTRY_ADMIN = 'ministry_admin',
  SCHOOL_DIRECTOR = 'school_director',
}

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'hashed_password' })
  hashedPassword: string;

  @Column({ name: 'full_name', nullable: true })
  fullName: string;

  @Column({ type: 'varchar' })
  role: UserRole;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @Column({ name: 'school_id', nullable: true })
  schoolId: number;

  @ManyToOne(() => School, (school) => school.users, { nullable: true })
  @JoinColumn({ name: 'school_id' })
  school: School;
}
