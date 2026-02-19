import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuizEntity, QuizShareEntity } from 'src/common/database/entities';
import {
  QuizRepository,
  QuizShareRepository,
} from 'src/common/database/repositories';
import { JwtGuard, JwtOptionalGuard } from 'src/common/guards';
import { QuizShareService } from './quiz-share.service';
import { QuizShareController } from './quiz-share.controller';

@Module({
  imports: [TypeOrmModule.forFeature([QuizEntity, QuizShareEntity])],
  controllers: [QuizShareController],
  providers: [
    QuizRepository,
    QuizShareRepository,
    JwtGuard,
    JwtOptionalGuard,
    QuizShareService,
  ],
})
export class QuizShareModule {}
