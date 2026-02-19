import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  QuestionRepository,
  UserAnswerRepository,
  UserResultRepository,
} from 'src/common/database/repositories';
import { CreateUserAnswerDto } from './models';
import { QuestionType } from 'src/common/database/enums';

@Injectable()
export class UserAnswerService {
  private readonly logger = new Logger(UserAnswerService.name);
  constructor(
    private readonly userAnswerRepository: UserAnswerRepository,
    private readonly userResultRepository: UserResultRepository,
    private readonly questionRepository: QuestionRepository,
  ) {}

  // --------------------------------------------------------------------------
  //------------------------ PUBLIC METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  public async createUserAnswer(
    dto: CreateUserAnswerDto,
    userId: number,
  ): Promise<void> {
    const { questionId, answerIds } = dto;
    const question = await this.questionRepository.findOne({
      where: { id: questionId },
    });
    if (!question) {
      this.logger.warn(`Question with ID ${questionId} not found.`);
      return;
    }

    const result = await this.userResultRepository.findOne({
      where: { userId, quizId: question.quizId },
      order: { id: 'DESC' },
    });
    if (!result) {
      throw new NotFoundException(
        `User result for user ID ${userId} and quiz ID ${question.quizId} not found.`,
      );
    }

    if (question.type == QuestionType.MULTIPLE_CHOICE) {
      await this.userAnswerRepository.save(
        answerIds.map((answerId) => ({
          questionId,
          answerId,
          userId,
          resultId: result.id,
        })),
      );
    } else {
      await this.userAnswerRepository.save({
        questionId,
        answerId: answerIds[0],
        userId,
        resultId: result.id,
      });
    }
  }
}
