import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  QuizEntity,
  UserAnswerEntity,
  UserResultEntity,
} from 'src/common/database/entities';
import {
  QuizRepository,
  UserAnswerRepository,
  UserResultRepository,
} from 'src/common/database/repositories';
import { JwtGuard, JwtOptionalGuard } from 'src/common/guards';
import { QuizService } from './quiz.service';
import { QuizController } from './quiz.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([QuizEntity, UserResultEntity, UserAnswerEntity]),
  ],
  controllers: [QuizController],
  providers: [
    QuizRepository,
    JwtGuard,
    QuizService,
    JwtOptionalGuard,
    UserAnswerRepository,
    UserResultRepository,
  ],
})
export class QuizModule {}
