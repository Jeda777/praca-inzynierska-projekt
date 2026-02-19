import { Controller, Get, Logger, Param, Query } from '@nestjs/common';
import { QuestionService } from './question.service';
import { ApiOkResponse, ApiQuery } from '@nestjs/swagger';
import { QuestionTakeRes } from './models';

@Controller('questions')
export class QuestionController {
  private readonly logger = new Logger(QuestionController.name);

  constructor(private readonly questionService: QuestionService) {}

  @Get(':id/take')
  @ApiQuery({
    name: 'code',
    description: 'Share code for accessing non-public quizzes',
    required: false,
  })
  @ApiOkResponse({ type: QuestionTakeRes })
  takeQuestion(@Param('id') id: string, @Query('code') code?: string) {
    return this.questionService.takeQuestion(id, code);
  }
}
