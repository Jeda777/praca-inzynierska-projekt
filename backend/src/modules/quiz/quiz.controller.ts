import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { QuizService } from './quiz.service';
import { User } from 'src/common/decorators';
import { type TokenPayload } from 'src/common/types';
import { JwtGuard, JwtOptionalGuard } from 'src/common/guards';
import { ApiOkResponse, ApiQuery } from '@nestjs/swagger';
import {
  CreateQuizDto,
  QuizAttemptRes,
  QuizFetchType,
  QuizPagedRes,
  QuizQueryDto,
  QuizRes,
  QuizResolveRes,
  QuizResultRes,
  ResolveQuizDto,
} from './models';

@Controller('quizzes')
export class QuizController {
  private readonly logger = new Logger(QuizController.name);

  constructor(private readonly quizService: QuizService) {}

  @Get()
  @UseGuards(JwtOptionalGuard)
  @ApiOkResponse({ type: QuizPagedRes })
  getQuizzes(@Query() query: QuizQueryDto, @User() user: TokenPayload) {
    if (!user && query.type === QuizFetchType.MY) {
      throw new BadRequestException(
        'Authentication required to fetch your quizzes.',
      );
    }
    return this.quizService.getQuizzes(query, user?.id);
  }

  @Get(':id')
  @UseGuards(JwtOptionalGuard)
  @ApiOkResponse({ type: QuizRes })
  getQuiz(
    @Param('id') quizId: number,
    @User() user: TokenPayload,
    @Query('includeCorrectAnswers') includeCorrectAnswers: boolean,
  ) {
    if (!user && includeCorrectAnswers) {
      throw new BadRequestException(
        'Authentication required to fetch quiz with correct answers.',
      );
    }

    return this.quizService.getQuiz(quizId, user?.id, includeCorrectAnswers);
  }

  @Get(':id/attempt')
  @UseGuards(JwtOptionalGuard)
  @ApiQuery({
    name: 'code',
    description: 'Share code for accessing non-public quizzes',
    required: false,
  })
  @ApiOkResponse({ type: QuizAttemptRes })
  getQuizAttempt(
    @Param('id') quizId: number,
    @User() user?: TokenPayload,
    @Query('code') code?: string,
  ) {
    return this.quizService.getQuizAttempt(quizId, user?.id, code);
  }

  @Get(':id/results')
  @UseGuards(JwtGuard)
  @ApiOkResponse({ type: QuizResultRes })
  getQuizResults(@Param('id') quizId: number, @User() user: TokenPayload) {
    return this.quizService.getQuizResults(quizId, user.id);
  }

  @Post()
  @UseGuards(JwtGuard)
  createQuiz(@Body() quiz: CreateQuizDto, @User() user: TokenPayload) {
    return this.quizService.createQuiz(quiz, user.id);
  }

  @Post(':id/resolve')
  @UseGuards(JwtOptionalGuard)
  @ApiOkResponse({ type: QuizResolveRes })
  resolveQuiz(
    @Param('id') quizId: number,
    @User() user: TokenPayload,
    @Body() dto: ResolveQuizDto,
    @Query('code') code?: string,
  ) {
    return this.quizService.resolveQuiz(quizId, dto, user?.id, code);
  }

  @Put(':id')
  @UseGuards(JwtGuard)
  updateQuiz(
    @Param('id') quizId: number,
    @Body() quiz: CreateQuizDto,
    @User() user: TokenPayload,
  ) {
    return this.quizService.updateQuiz(quizId, quiz, user.id);
  }

  @Patch(':id/visibility')
  @UseGuards(JwtGuard)
  toggleQuizVisibility(
    @Param('id') quizId: number,
    @User() user: TokenPayload,
  ) {
    return this.quizService.toggleQuizVisibility(quizId, user.id);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  deleteQuiz(@User() user: TokenPayload, @Param('id') quizId: number) {
    return this.quizService.deleteQuiz(quizId, user.id);
  }
}
