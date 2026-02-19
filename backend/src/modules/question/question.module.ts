import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionEntity } from 'src/common/database/entities';
import { QuestionRepository } from 'src/common/database/repositories';
import { JwtGuard, JwtOptionalGuard } from 'src/common/guards';
import { QuestionController } from './question.controller';
import { QuestionService } from './question.service';

@Module({
  imports: [TypeOrmModule.forFeature([QuestionEntity])],
  controllers: [QuestionController],
  providers: [QuestionRepository, JwtGuard, JwtOptionalGuard, QuestionService],
})
export class QuestionModule {}
