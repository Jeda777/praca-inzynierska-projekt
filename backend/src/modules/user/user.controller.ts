import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  Req,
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
import { LoginAttemptsService } from './login-attempts.service';

@Controller()
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly loginAttemptsService: LoginAttemptsService,
  ) {}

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
    const email = dto.email;
    this.loginAttemptsService.checkBlocked(email);

    try {
      const authRes = await this.userService.login(dto);
      this.setRefreshCookie(res, authRes.refreshToken);

      this.loginAttemptsService.reset(email);

      return this.stripRefresh(authRes);
    } catch (error) {
      this.loginAttemptsService.registerFailedAttempt(email);
      throw error;
    }
  }

  @Post('refresh')
  @HttpCode(200)
  @ApiOkResponse({ type: AuthRes })
  async refresh(
    @Cookies('refreshToken') refreshToken: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const authRes = await this.userService.refresh(refreshToken);
    this.setRefreshCookie(res, authRes.refreshToken);
    return this.stripRefresh(authRes);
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

  @Post('logout')
  @HttpCode(200)
  @UseGuards(JwtGuard)
  @ApiOkResponse()
  async logout(
    @Res({ passthrough: true }) res: Response,
    @User() user: TokenPayload,
  ) {
    this.userService.logout(user.id);
    res.clearCookie('refreshToken');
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
