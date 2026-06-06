import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('schools')
export class School extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column({ nullable: true })
  kebele: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ name: 'director_name', nullable: true })
  directorName: string;

  @Column({ name: 'school_type', nullable: true })
  schoolType: string;

  @Column({ name: 'grade_range_from', nullable: true })
  gradeRangeFrom: number;

  @Column({ name: 'grade_range_to', nullable: true })
  gradeRangeTo: number;

  @OneToMany(() => User, (user) => user.school)
  users: User[];
}
