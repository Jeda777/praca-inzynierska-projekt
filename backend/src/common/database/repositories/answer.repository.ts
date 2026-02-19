import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnswerEntity } from '../entities/answer.entity';

@Injectable()
export class AnswerRepository extends Repository<AnswerEntity> {
  constructor(
    @InjectRepository(AnswerEntity)
    private readonly repository: Repository<AnswerEntity>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }
}
