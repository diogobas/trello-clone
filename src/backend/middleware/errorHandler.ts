import { Response, Request, NextFunction } from 'express'

export class ValidationError extends Error {
  constructor(
    message: string,
    public field?: string
  ) {
    super(message)
    this.name = 'ValidationError'
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NotFoundError'
  }
}

export class ConflictError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ConflictError'
  }
}

export class UnauthorizedError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'UnauthorizedError'
  }
}

export function mapErrorToCode(error: Error): string {
  if (error instanceof ValidationError) return 'VALIDATION_ERROR'
  if (error instanceof NotFoundError) return 'NOT_FOUND'
  if (error instanceof ConflictError) return 'CONFLICT'
  if (error instanceof UnauthorizedError) return 'UNAUTHORIZED'
  return 'INTERNAL_ERROR'
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const code = mapErrorToCode(err)
  const statusCode = code === 'NOT_FOUND' ? 404 : code === 'CONFLICT' ? 409 : 500

  console.error(`❌ [${code}] ${err.message}`, err)

  res.status(statusCode).json({
    error: {
      code,
      message: err.message,
      ...(err instanceof ValidationError && { field: err.field }),
    },
  })
}
