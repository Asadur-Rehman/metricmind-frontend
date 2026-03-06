import type { AxiosError } from 'axios';

export type AppError = {
  title: string;
  message: string;
  status?: number;
};

function isAxiosError(err: unknown): err is AxiosError<any> {
  return typeof err === 'object' && err !== null && (err as any).isAxiosError === true;
}

export function toAppError(err: unknown, fallbackTitle = 'Something went wrong'): AppError {
  if (isAxiosError(err)) {
    const status = err.response?.status;
    const data = err.response?.data as any;

    const message =
      (Array.isArray(data?.message) ? data.message.join(', ') : data?.message) ||
      data?.error ||
      err.message ||
      'Request failed';

    if (status === 401) {
      return { title: 'Session expired', message: 'Please sign in again.', status };
    }

    if (status === 403) {
      return { title: 'Not allowed', message: 'You do not have permission to do that.', status };
    }

    if (status === 404) {
      return { title: 'Not found', message: 'The requested resource does not exist.', status };
    }

    if (status && status >= 500) {
      return { title: 'Server error', message: 'Please try again in a moment.', status };
    }

    return { title: fallbackTitle, message, status };
  }

  if (err instanceof Error) {
    return { title: fallbackTitle, message: err.message };
  }

  return { title: fallbackTitle, message: 'Unexpected error' };
}

