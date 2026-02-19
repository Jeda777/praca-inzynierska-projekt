import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuizShareEntity } from '../entities/quiz-share.entity';

@Injectable()
export class QuizShareRepository extends Repository<QuizShareEntity> {
  constructor(
    @InjectRepository(QuizShareEntity)
    private readonly repository: Repository<QuizShareEntity>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }
}
