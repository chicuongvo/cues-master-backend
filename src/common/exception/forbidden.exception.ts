import { Exception } from './exception';

export abstract class ForbiddenException extends Exception {
  readonly status: number = 403;
}
