import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import {
  UserRepository,
  UserResultRepository,
} from 'src/common/database/repositories';
import { JwtService } from 'src/common/services';
import {
  AuthInternalRes,
  AuthRes,
  LoginDto,
  RegisterDto,
  UserResultPagedRes,
  UserResultRes,
} from './models';
import * as bcrypt from 'bcrypt';
import { UserResultQueryDto } from './models/dtos/user-result-query.dto';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userResultRepository: UserResultRepository,
    private readonly jwtService: JwtService,
  ) {}

  // --------------------------------------------------------------------------
  //------------------------ PUBLIC METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  public async getUserResults(
    userId: number,
    { limit, page, search }: UserResultQueryDto,
  ): Promise<UserResultPagedRes> {
    const qb = this.userResultRepository
      .createQueryBuilder('result')
      .where('result.userId = :userId', { userId })
      .leftJoin('result.quiz', 'quiz')
      .select([
        'result.id AS id',
        'result.points AS points',
        'quiz.title AS quizTitle',
        'quiz.id AS quizId',
        'quiz.max_points AS maxPoints',
      ]);

    if (search) {
      qb.andWhere('quiz.title LIKE :search', { search: `%${search}%` });
    }

    const count = await qb.getCount();

    const results = await qb
      .clone()
      .offset((page - 1) * limit)
      .limit(limit)
      .orderBy('result.id', 'DESC')
      .getRawMany<UserResultRes>();

    return {
      data: results,
      meta: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        page,
        limit,
      },
    };
  }

  public async login(dto: LoginDto): Promise<AuthInternalRes> {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.buildAuthInternalResponse(user);
  }

  public async refresh(refreshToken: string): Promise<AuthRes> {
    const payload = await this.jwtService.verifyRefreshToken(refreshToken);

    const user = await this.userRepository.findOne({
      where: { id: payload.id },
    });
    if (!user || !user.refreshToken) throw new UnauthorizedException();

    const isValid = await bcrypt.compare(refreshToken, user.refreshToken);

    if (!isValid) throw new UnauthorizedException();

    return this.buildAuthResponse(user);
  }

  public async register(dto: RegisterDto): Promise<AuthInternalRes> {
    const existing = await this.userRepository.isTaken(dto.email, dto.username);
    if (existing) {
      throw new ConflictException(
        'User with this email or username already exists',
      );
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userRepository.save({
      ...dto,
      password: hashedPassword,
    });

    return this.buildAuthInternalResponse(user);
  }

  // --------------------------------------------------------------------------
  //------------------------ PRIVATE METHODS (A -> Z) --------------------------
  // --------------------------------------------------------------------------

  private async buildAuthInternalResponse(user: any): Promise<AuthInternalRes> {
    const payload = { id: user.id, email: user.email, username: user.username };
    const accessToken = await this.jwtService.generateAccessToken(payload);
    const refreshToken = await this.jwtService.generateRefreshToken(payload);

    user.refreshToken = await bcrypt.hash(refreshToken, 10);
    await this.userRepository.save(user);

    return { ...payload, accessToken, refreshToken };
  }

  private async buildAuthResponse(user: any): Promise<AuthRes> {
    const payload = { id: user.id, email: user.email, username: user.username };
    const accessToken = await this.jwtService.generateAccessToken(payload);

    return { ...payload, accessToken };
  }
}
