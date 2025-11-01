import { Exception } from './exception';

export abstract class BadRequestException extends Exception {
  readonly status: number = 400;
}
