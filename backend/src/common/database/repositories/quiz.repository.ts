import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuizEntity } from '../entities/quiz.entity';

@Injectable()
export class QuizRepository extends Repository<QuizEntity> {
  constructor(
    @InjectRepository(QuizEntity)
    private readonly repository: Repository<QuizEntity>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }
}
