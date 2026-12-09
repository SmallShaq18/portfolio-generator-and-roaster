export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8787').replace(/\/+$/, '');

export function getFriendlyErrorMessage(status?: number, err?: unknown): string {
  if (status === 422) {
    return 'We could not roast that input. Check the code, username, or URL you submitted and try again.';
  }
  if (err instanceof Error && /turnstile|captcha|verification failed/i.test(err.message)) {
    return 'Security verification failed. Please complete the Turnstile check and try again.';
  }
  if (status === 429) {
    return 'Too many requests. Please slow down and try again in a moment. (Rate limit exceeded)';
  }
  if (status === 413) {
    return 'Payload too large. Please reduce the size of your input or code and try again.';
  }
  if (err instanceof DOMException && err.name === 'AbortError') {
    return 'The request timed out. Please try again.';
  }
  if (err instanceof Error && err.message.includes('timeout')) {
    return 'The request timed out. Please try again.';
  }
  if (!status && (err instanceof TypeError || (err instanceof Error && err.message.includes('Failed to fetch')))) {
    return 'Network connection failed. Please check your internet connection.';
  }
  if (err instanceof Error) {
    return err.message;
  }
  return 'An unexpected error occurred. Please try again.';
}
