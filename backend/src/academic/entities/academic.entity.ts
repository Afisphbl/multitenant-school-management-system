import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/base.entity';
import { School } from '../../schools/entities/school.entity';

@Entity('grades')
export class Grade extends TenantBaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  level: number;

  @Column({ nullable: true })
  name: string;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;

  @OneToMany(() => Section, (section) => section.grade)
  sections: Section[];
}

@Entity('sections')
export class Section extends TenantBaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ name: 'grade_id' })
  gradeId: number;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;

  @ManyToOne(() => Grade, (grade) => grade.sections)
  @JoinColumn({ name: 'grade_id' })
  grade: Grade;
}

@Entity('subjects')
export class Subject extends TenantBaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  code: string;

  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;
}
