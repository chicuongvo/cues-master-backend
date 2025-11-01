import { Exception } from './exception';

export abstract class UnauthorizedException extends Exception {
  readonly status: number = 401;
}
