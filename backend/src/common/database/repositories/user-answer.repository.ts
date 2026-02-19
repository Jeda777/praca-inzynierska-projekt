import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAnswerEntity } from '../entities/user-answer.entity';

@Injectable()
export class UserAnswerRepository extends Repository<UserAnswerEntity> {
  constructor(
    @InjectRepository(UserAnswerEntity)
    private readonly repository: Repository<UserAnswerEntity>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }
}
