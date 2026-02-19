import {
  Body,
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { QuizShareService } from './quiz-share.service';
import { User } from 'src/common/decorators';
import { type TokenPayload } from 'src/common/types';
import { JwtGuard } from 'src/common/guards';
import { CreateQuizShareDto, QuizShareRes } from './models';
import { ApiOkResponse } from '@nestjs/swagger';

@Controller('quiz-shares')
export class QuizShareController {
  private readonly logger = new Logger(QuizShareController.name);

  constructor(private readonly quizShareService: QuizShareService) {}

  @Get(':id')
  @ApiOkResponse({ type: QuizShareRes })
  getQuizShare(@Param('id') shareId: string) {
    return this.quizShareService.getQuizShare(shareId);
  }

  @Post()
  @UseGuards(JwtGuard)
  createQuizShare(@User() user: TokenPayload, @Body() dto: CreateQuizShareDto) {
    this.quizShareService.createQuizShare(user.id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  deleteQuizShare(@User() user: TokenPayload, @Param('id') shareId: string) {
    this.quizShareService.deleteQuizShare(shareId, user.id);
  }
}
