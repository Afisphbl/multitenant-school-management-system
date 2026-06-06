import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grade, Section, Subject } from './entities/academic.entity';

@Injectable()
export class AcademicService {
  constructor(
    @InjectRepository(Grade)
    private gradeRepository: Repository<Grade>,
    @InjectRepository(Section)
    private sectionRepository: Repository<Section>,
    @InjectRepository(Subject)
    private subjectRepository: Repository<Subject>,
  ) {}

  async findAllGrades(schoolId: number): Promise<Grade[]> {
    return this.gradeRepository.find({ where: { schoolId, isDeleted: false } });
  }

  async createGrade(gradeData: any, schoolId: number): Promise<Grade> {
    const grade = this.gradeRepository.create({ ...gradeData, schoolId });
    return this.gradeRepository.save(grade) as any;
  }

  async findAllSections(schoolId: number): Promise<Section[]> {
    return this.sectionRepository.find({
      where: { schoolId, isDeleted: false },
      relations: { grade: true }
    });
  }

  async createSection(sectionData: any, schoolId: number): Promise<Section> {
    const section = this.sectionRepository.create({ ...sectionData, schoolId });
    return this.sectionRepository.save(section) as any;
  }

  async findAllSubjects(schoolId: number): Promise<Subject[]> {
    return this.subjectRepository.find({ where: { schoolId, isDeleted: false } });
  }

  async createSubject(subjectData: any, schoolId: number): Promise<Subject> {
    const subject = this.subjectRepository.create({ ...subjectData, schoolId });
    return this.subjectRepository.save(subject) as any;
  }
}
