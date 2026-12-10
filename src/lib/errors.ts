// FILE: src/lib/errors.ts
export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public readonly field?: string) {
    super('VALIDATION_ERROR', message);
    this.name = 'ValidationError';
  }
}

export class AuthError extends AppError {
  constructor(message: string, cause?: unknown) {
    super('AUTH_ERROR', message, cause);
    this.name = 'AuthError';
  }
}

export class NetworkError extends AppError {
  constructor(message: string, cause?: unknown) {
    super('NETWORK_ERROR', message, cause);
    this.name = 'NetworkError';
  }
}

export class PairingError extends AppError {
  constructor(message: string, cause?: unknown) {
    super('PAIRING_ERROR', message, cause);
    this.name = 'PairingError';
  }
}

export class CryptoError extends AppError {
  constructor(message: string, cause?: unknown) {
    super('CRYPTO_ERROR', message, cause);
    this.name = 'CryptoError';
  }
}

export function toAppError(err: unknown): AppError {
  if (err instanceof AppError) return err;
  if (err instanceof Error) return new AppError('UNKNOWN_ERROR', err.message, err);
  return new AppError('UNKNOWN_ERROR', String(err));
}

export function getErrorMessage(err: unknown): string {
  if (err instanceof AppError) return err.message;
  if (err instanceof Error) return err.message;
  return 'An unexpected error occurred.';
}