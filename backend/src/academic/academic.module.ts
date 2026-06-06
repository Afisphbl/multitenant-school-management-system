import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Grade, Section, Subject } from './entities/academic.entity';
import { AcademicService } from './academic.service';
import { AcademicController } from './academic.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Grade, Section, Subject])],
  providers: [AcademicService],
  controllers: [AcademicController],
})
export class AcademicModule {}
