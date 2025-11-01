export abstract class Exception extends Error {
  abstract readonly status: number;
  abstract readonly code: string;
  abstract readonly message: string;
}
