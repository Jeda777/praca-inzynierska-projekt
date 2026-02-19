import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  QuestionEntity,
  UserAnswerEntity,
  UserResultEntity,
} from 'src/common/database/entities';
import {
  QuestionRepository,
  UserAnswerRepository,
  UserResultRepository,
} from 'src/common/database/repositories';
import { JwtGuard } from 'src/common/guards';
import { UserAnswerController } from './user-answer.controller';
import { UserAnswerService } from './user-answer.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserAnswerEntity,
      QuestionEntity,
      UserResultEntity,
    ]),
  ],
  controllers: [UserAnswerController],
  providers: [
    UserAnswerRepository,
    UserResultRepository,
    JwtGuard,
    UserAnswerService,
    QuestionRepository,
  ],
})
export class UserAnswerModule {}
