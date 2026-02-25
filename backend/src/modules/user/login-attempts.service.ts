import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class LoginAttemptsService {
  private attempts = new Map<string, { count: number; lastTry: number }>();

  registerFailedAttempt(email: string) {
    const now = Date.now();
    const entry = this.attempts.get(email) || { count: 0, lastTry: now };

    entry.count += 1;
    entry.lastTry = now;

    this.attempts.set(email, entry);
  }

  checkBlocked(email: string) {
    const entry = this.attempts.get(email);
    if (
      entry &&
      entry.count >= 3 &&
      Date.now() - entry.lastTry < 15 * 60 * 1000
    ) {
      throw new HttpException('Too many failed attempts', HttpStatus.LOCKED);
    }
  }

  reset(email: string) {
    this.attempts.delete(email);
  }
}
