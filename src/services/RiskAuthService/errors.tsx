import Bugsnag from '@bugsnag/js';

export class RiskAuthServiceError extends Error {
  constructor(message: string, e?: Error) {
    super(message);
    this.name = 'RickAuthServiceError';
    if (e) {
      this.message += `:${e.message}`;
      this.stack = e.stack;
    }
  }
}

export const handleError = (message: string): void => {
  const error = new RiskAuthServiceError(message);
  Bugsnag.notify(error);
};
