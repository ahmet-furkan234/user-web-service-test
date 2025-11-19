export class AppError extends Error {
  public statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}
export class BadRequestException extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}
export class NotFoundException extends AppError {
  constructor(message: string) {
    super(message, 404);
  }
}
export class ConflictException extends AppError {
  constructor(message: string) {
    super(message, 409);
  }
}

export class AuthorizationException extends AppError {
  constructor(message: string) {
    super(message, 401);
  }
}

export class EmailException extends AppError {
  constructor(message: string) {
    super(message, 502);
  }
}

export class EmailSendException extends EmailException {
  constructor(message: string = "E-posta gönderilemedi") {
    super(message);
  }
}

export class EmailConfigurationException extends EmailException {
  constructor(message: string = "E-posta yapılandırması hatası") {
    super(message);
  }
}

export class EmailValidationException extends EmailException {
  constructor(message: string = "E-posta doğrulama hatası") {
    super(message);
  }
}
