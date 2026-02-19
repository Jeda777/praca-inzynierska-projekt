import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionEntity } from '../entities/question.entity';

@Injectable()
export class QuestionRepository extends Repository<QuestionEntity> {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly repository: Repository<QuestionEntity>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }
}
