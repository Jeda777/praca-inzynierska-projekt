import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  QuizRepository,
  QuizShareRepository,
} from 'src/common/database/repositories';
import { CreateQuizShareDto, QuizShareRes } from './models';
import { QuizShareEntity } from 'src/common/database/entities';

@Injectable()
export class QuizShareService {
  private readonly logger = new Logger(QuizShareService.name);
  constructor(
    private readonly quizShareRepository: QuizShareRepository,
    private readonly quizRepository: QuizRepository,
  ) {}

  // --------------------------------------------------------------------------
  //------------------------ PUBLIC METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  public async createQuizShare(
    userId: number,
    dto: CreateQuizShareDto,
  ): Promise<void> {
    const { quizId, expiresAt } = dto;
    const quiz = await this.quizRepository.findOne({
      where: { id: quizId, ownerId: userId },
    });
    if (!quiz) {
      throw new NotFoundException(
        'Quiz not found or you do not have permission to share it.',
      );
    }

    await this.quizShareRepository.save({
      quizId,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    });
  }

  public async deleteQuizShare(shareId: string, userId: number): Promise<void> {
    const share = await this.quizShareRepository.findOne({
      where: { id: shareId, quiz: { ownerId: userId } },
    });
    if (!share) {
      throw new NotFoundException(
        'Quiz share not found or you do not have permission to delete it.',
      );
    }
    await this.quizShareRepository.delete(shareId);
  }

  public async getQuizShare(shareId: string): Promise<QuizShareRes> {
    const result = await this.quizShareRepository.findOne({
      where: { id: shareId },
    });
    if (!result) {
      throw new NotFoundException('Quiz share not found.');
    }
    if (result.expiresAt && result.expiresAt < new Date()) {
      throw new NotFoundException('Quiz share has expired.');
    }

    return result;
  }
}
