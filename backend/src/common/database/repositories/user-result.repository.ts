import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserResultEntity } from '../entities';

@Injectable()
export class UserResultRepository extends Repository<UserResultEntity> {
  constructor(
    @InjectRepository(UserResultEntity)
    private readonly repository: Repository<UserResultEntity>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }
}
