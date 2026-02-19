import { AuthRes } from './auth.res';

export class AuthInternalRes extends AuthRes {
  refreshToken: string;
}
