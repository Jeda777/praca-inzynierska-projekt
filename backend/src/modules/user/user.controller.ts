import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AuthRes, LoginDto, RegisterDto, UserResultPagedRes } from './models';
import { Cookies, User } from 'src/common/decorators';
import { type Response } from 'express';
import { ApiOkResponse } from '@nestjs/swagger';
import { JwtGuard } from 'src/common/guards';
import { type TokenPayload } from 'src/common/types';
import { UserResultQueryDto } from './models/dtos/user-result-query.dto';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('users/:id/results')
  @UseGuards(JwtGuard)
  @ApiOkResponse({ type: UserResultPagedRes })
  getUserResults(
    @Param('id') userId: number,
    @User() user: TokenPayload,
    @Query() query: UserResultQueryDto,
  ) {
    if (userId !== user.id) {
      throw new ForbiddenException(
        'You are not authorized to view these results.',
      );
    }
    return this.userService.getUserResults(user.id, query);
  }

  @Post('login')
  @HttpCode(200)
  @ApiOkResponse({ type: AuthRes })
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const authRes = await this.userService.login(dto);
    this.setRefreshCookie(res, authRes.refreshToken);
    return this.stripRefresh(authRes);
  }

  @Post('refresh')
  @HttpCode(200)
  @ApiOkResponse({ type: AuthRes })
  refresh(@Cookies('refreshToken') refreshToken: string) {
    return this.userService.refresh(refreshToken);
  }

  @Post('register')
  @HttpCode(200)
  @ApiOkResponse({ type: AuthRes })
  async register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const authRes = await this.userService.register(dto);
    this.setRefreshCookie(res, authRes.refreshToken);
    return this.stripRefresh(authRes);
  }

  private setRefreshCookie(res: Response, token: string) {
    res.cookie('refreshToken', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
  }

  private stripRefresh(data: any): AuthRes {
    const { refreshToken, ...rest } = data;
    return rest;
  }
}
