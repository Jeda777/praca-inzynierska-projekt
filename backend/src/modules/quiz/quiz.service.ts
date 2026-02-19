import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  QuizRepository,
  UserAnswerRepository,
  UserResultRepository,
} from 'src/common/database/repositories';
import { QuestionType } from 'src/common/database/enums';
import { DataSource } from 'typeorm';
import {
  QuestionEntity,
  QuizEntity,
  UserResultEntity,
} from 'src/common/database/entities';
import {
  CreateQuizDto,
  QuizAttemptRes,
  QuizBaseRes,
  QuizFetchType,
  QuizPagedRes,
  QuizQueryDto,
  QuizRes,
  QuizResolveRes,
  QuizResultRes,
  ResolveQuizDto,
} from './models';

@Injectable()
export class QuizService {
  private readonly logger = new Logger(QuizService.name);
  constructor(
    private readonly quizRepository: QuizRepository,
    private readonly userAnswerRepository: UserAnswerRepository,
    private readonly userResultRepository: UserResultRepository,
    private readonly dataSource: DataSource,
  ) {}

  // --------------------------------------------------------------------------
  //------------------------ PUBLIC METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  public async createQuiz(quiz: CreateQuizDto, userId: number): Promise<void> {
    this.validateQuestions(quiz.questions);

    await this.quizRepository.save({
      ...quiz,
      ownerId: userId,
      maxPoints: quiz.questions.reduce((sum, q) => sum + q.points, 0),
    });
  }

  public async deleteQuiz(quizId: number, userId: number): Promise<void> {
    const result = await this.quizRepository.delete({
      id: quizId,
      ownerId: userId,
    });
    if (result.affected === 0) {
      throw new NotFoundException(
        'Quiz not found or you do not have permission to delete it.',
      );
    }
  }

  public async getQuiz(
    quizId: number,
    userId?: number,
    includeCorrectAnswers: boolean = false,
  ): Promise<QuizRes> {
    const qb = this.quizRepository
      .createQueryBuilder('quiz')
      .where('quiz.id = :quizId', { quizId })
      .leftJoin('quiz.questions', 'question')
      .leftJoin('question.answers', 'answer');

    qb.select(['quiz', 'question']);

    if (includeCorrectAnswers && userId) {
      qb.andWhere('quiz.ownerId = :userId', { userId }).addSelect('answer');
    } else {
      qb.andWhere('quiz.isPublic = true OR quiz.ownerId = :userId', { userId })
        .addSelect('answer.id')
        .addSelect('answer.content')
        .addSelect('answer.questionId')
        .addSelect('answer.number');
    }

    const quiz = await qb.getOne();

    if (!quiz) {
      throw new NotFoundException(
        'Quiz not found or you do not have permission to fetch it with correct answers.',
      );
    }

    return quiz;
  }

  public async getQuizAttempt(
    quizId: number,
    userId?: number,
    code?: string,
  ): Promise<QuizAttemptRes> {
    const qb = this.quizRepository
      .createQueryBuilder('quiz')
      .where('quiz.id = :quizId', { quizId })
      .leftJoin('quiz.questions', 'question')
      .leftJoin('quiz.shares', 'shares');
    qb.select(['quiz', 'question.id', 'question.number']);
    if (code) {
      qb.andWhere('shares.id = :code', { code });
    } else {
      qb.andWhere('quiz.isPublic = true');
    }
    const quiz = await qb.getOne();

    if (!quiz) {
      throw new NotFoundException(
        'Quiz attempt not found with the provided code.',
      );
    }

    if (userId) {
      await this.userResultRepository.save({
        quizId,
        userId,
      });
    }

    return quiz;
  }

  public async getQuizResults(
    quizId: number,
    userId: number,
  ): Promise<QuizResultRes> {
    const qb = this.quizRepository
      .createQueryBuilder('quiz')
      .leftJoin('quiz.results', 'result')
      .leftJoin('result.user', 'user')
      .where('result.quizId = :quizId', { quizId })
      .andWhere('quiz.ownerId = :userId', { userId })
      .select([
        'result.points',
        'user.username',
        'quiz.maxPoints',
        'quiz.id',
        'quiz.title',
        'result.id',
      ])
      .orderBy('result.points', 'DESC');

    const results = await qb.getOne();
    if (!results) {
      throw new NotFoundException(
        'Quiz results not found or you do not have permission to view them.',
      );
    }
    return results;
  }

  public async getQuizzes(
    { page, limit, type, search }: QuizQueryDto,
    userId?: number,
  ): Promise<QuizPagedRes> {
    const qb = this.quizRepository
      .createQueryBuilder('quiz')
      .loadRelationCountAndMap('quiz.questionsCount', 'quiz.questions');

    if (type === QuizFetchType.MY) {
      qb.where('quiz.ownerId = :userId', { userId })
        .orderBy('quiz.id', 'DESC')
        .leftJoinAndSelect('quiz.shares', 'shares');
    } else {
      qb.where('quiz.isPublic = true').orderBy('quiz.finishCount', 'DESC');
    }

    if (search) {
      qb.andWhere('quiz.title LIKE :search', { search: `%${search}%` });
    }

    qb.skip((page - 1) * limit).take(limit);

    const [data, totalItems] = (await qb.getManyAndCount()) as any as [
      QuizBaseRes[],
      number,
    ];

    return {
      data,
      meta: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit),
      },
    };
  }

  public async resolveQuiz(
    quizId: number,
    dto: ResolveQuizDto,
    userId?: number,
    code?: string,
  ): Promise<QuizResolveRes> {
    const qb = this.quizRepository
      .createQueryBuilder('quiz')
      .where('quiz.id = :quizId', { quizId })
      .leftJoin('quiz.questions', 'question')
      .leftJoin('question.answers', 'answer')
      .leftJoin('quiz.shares', 'shares');
    qb.select(['quiz', 'question', 'answer']);
    if (code) {
      qb.andWhere('shares.id = :code', { code });
    } else {
      qb.andWhere('quiz.isPublic = true');
    }
    const quiz = await qb.getOne();
    if (!quiz) {
      throw new NotFoundException('Quiz not found.');
    }

    quiz.finishCount += 1;
    await this.quizRepository.save(quiz);

    const userResult = userId
      ? await this.userResultRepository.findOne({
          where: { quizId, userId },
          order: { id: 'DESC' },
          relations: {
            userAnswers: true,
          },
        })
      : null;

    const userAnswers = userResult
      ? await this.getUserAnswers(userResult)
      : dto.answers;
    this.logger.debug(userAnswers);
    if (!userAnswers) {
      throw new BadRequestException(
        'Answers are required for quiz resolution.',
      );
    }

    const score = this.calculateScore(quiz, userAnswers);

    if (userResult !== null) {
      userResult.points = score;
      await this.userResultRepository.save(userResult);
    }

    return { ...quiz, score };
  }

  public async toggleQuizVisibility(
    quizId: number,
    userId: number,
  ): Promise<void> {
    const quiz = await this.quizRepository.findOne({
      where: { id: quizId, ownerId: userId },
    });
    if (!quiz) {
      throw new NotFoundException(
        'Quiz not found or you do not have permission to update it.',
      );
    }
    quiz.isPublic = !quiz.isPublic;
    await this.quizRepository.save(quiz);
  }

  public async updateQuiz(
    quizId: number,
    dto: CreateQuizDto,
    userId: number,
  ): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const {
        defaultTimePerQuestion,
        isPublic,
        questions,
        title,
        description,
      } = dto;
      const quizToUpdate = await manager.findOne(QuizEntity, {
        where: { id: quizId, ownerId: userId },
        relations: { questions: { answers: true } },
      });
      if (!quizToUpdate) {
        throw new NotFoundException(
          'Quiz not found or you do not have permission to update it.',
        );
      }
      if (quizToUpdate.isPublic || quizToUpdate.finishCount > 0) {
        throw new BadRequestException(
          'Cannot update a quiz that is public or has been taken by users.',
        );
      }
      this.validateQuestions(questions);

      await manager.delete(QuestionEntity, { quizId: quizId });

      quizToUpdate.title = title;
      quizToUpdate.description = description;
      quizToUpdate.isPublic = isPublic;
      quizToUpdate.defaultTimePerQuestion = defaultTimePerQuestion;
      quizToUpdate.maxPoints = questions.reduce((sum, q) => sum + q.points, 0);
      quizToUpdate.questions = dto.questions as QuestionEntity[];

      await manager.save(quizToUpdate);
    });
  }

  // --------------------------------------------------------------------------
  //------------------------ PRIVATE METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  private calculateScore(
    quiz: QuizEntity,
    userAnswers: { questionId: number; answerIds: number[] }[],
  ): number {
    let score = 0;
    quiz.questions.forEach((question) => {
      const userAnswer = userAnswers.find((a) => a.questionId === question.id);
      if (!userAnswer) {
        return;
      }
      const correctAnswerIds = question.answers
        .filter((a) => a.isCorrect)
        .map((a) => a.id);
      if (
        userAnswer.answerIds.length === correctAnswerIds.length &&
        userAnswer.answerIds.every((id) => correctAnswerIds.includes(id))
      ) {
        score += question.points;
      }
    });
    return score;
  }

  private async getUserAnswers(userResult: UserResultEntity) {
    const result = userResult.userAnswers;
    return result.reduce(
      (acc, answer) => {
        const questionId = answer.questionId;
        if (!acc.find((q) => q.questionId === questionId)) {
          acc.push({ questionId, answerIds: [answer.answerId] });
        } else {
          const question = acc.find((q) => q.questionId === questionId)!;
          question.answerIds.push(answer.answerId);
        }
        return acc;
      },
      [] as { questionId: number; answerIds: number[] }[],
    );
  }

  private validateQuestions(questions: CreateQuizDto['questions']): void {
    questions.forEach((question) => {
      switch (question.type) {
        case QuestionType.SINGLE_CHOICE:
          if (question.answers.filter((a) => a.isCorrect).length !== 1) {
            throw new BadRequestException(
              'Single choice questions must have exactly one correct answer.',
            );
          }
          break;

        case QuestionType.MULTIPLE_CHOICE:
          if (question.answers.filter((a) => a.isCorrect).length < 1) {
            throw new BadRequestException(
              'Multiple choice questions must have at least one correct answer.',
            );
          }
          break;

        case QuestionType.TRUE_FALSE:
          if (question.answers.length !== 2) {
            throw new BadRequestException(
              'True/False questions must have exactly two answers.',
            );
          }
          if (
            !question.answers.some((a) => a.isCorrect) ||
            !question.answers.some((a) => !a.isCorrect)
          ) {
            throw new BadRequestException(
              'True/False questions must have one correct and one incorrect answer.',
            );
          }
          break;

        default:
          throw new BadRequestException('Invalid question type.');
      }
    });
  }
}
