import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { QuestionRepository } from 'src/common/database/repositories';
import { Brackets } from 'typeorm';
import { QuestionTakeRes } from './models';

@Injectable()
export class QuestionService {
  private readonly logger = new Logger(QuestionService.name);
  constructor(private readonly questionRepository: QuestionRepository) {}

  // --------------------------------------------------------------------------
  //------------------------ PUBLIC METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  public async takeQuestion(
    id: string,
    code?: string,
  ): Promise<QuestionTakeRes> {
    const qb = this.questionRepository
      .createQueryBuilder('question')
      .leftJoin('question.answers', 'answer')
      .leftJoin('question.quiz', 'quiz')
      .leftJoin('quiz.shares', 'share')
      .where('question.id = :id', { id })
      .andWhere(
        new Brackets((qb) => {
          qb.where('quiz.isPublic = true');

          if (code) {
            qb.orWhere('share.id = :code', { code });
          }
        }),
      )
      .select(['question', 'answer.id', 'answer.content', 'answer.number']);
    const result = await qb.getOne();

    if (!result) {
      throw new NotFoundException('Question not found or access denied.');
    }
    return result;
  }
}
