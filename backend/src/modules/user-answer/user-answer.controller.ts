import { Body, Controller, Logger, Post, UseGuards } from '@nestjs/common';
import { User } from 'src/common/decorators';
import { type TokenPayload } from 'src/common/types';
import { CreateUserAnswerDto } from './models';
import { JwtGuard } from 'src/common/guards';
import { UserAnswerService } from './user-answer.service';

@Controller('user-answers')
export class UserAnswerController {
  private readonly logger = new Logger(UserAnswerController.name);

  constructor(private readonly userAnswerService: UserAnswerService) {}

  @Post()
  @UseGuards(JwtGuard)
  createUserAnswer(
    @Body() userAnswerDto: CreateUserAnswerDto,
    @User() user: TokenPayload,
  ) {
    return this.userAnswerService.createUserAnswer(userAnswerDto, user.id);
  }
}
