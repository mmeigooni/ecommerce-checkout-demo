const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function retryWithBackoff<T>(
  operation: () => Promise<T>,
  maxAttempts = 3,
  baseDelayMs = 100
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (attempt === maxAttempts) {
        break;
      }

      const exponential = baseDelayMs * 2 ** (attempt - 1);
      const jitter = Math.floor(exponential * Math.random() * 0.25);
      await sleep(exponential + jitter);
    }
  }

  throw lastError;
}
