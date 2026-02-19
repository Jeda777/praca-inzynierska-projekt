import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '../services/jwt.service';

@Injectable()
export class JwtOptionalGuard implements CanActivate {
  private readonly logger = new Logger(JwtOptionalGuard.name);

  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];
    if (!authHeader) {
      return true;
    }
    const token = authHeader.split(' ')[1];
    if (!token) {
      return true;
    }

    try {
      const payload = await this.jwtService.verifyAccessToken(token);
      request.user = payload; // Attach user info to the request object
      return true;
    } catch (error) {
      throw new UnauthorizedException();
    }
  }
}
