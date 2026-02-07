function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function nextBackoffDelayMs(attempt: number): number {
  const baseDelay = 75;
  const cappedAttempt = Math.min(attempt, 6);
  const exponential = baseDelay * 2 ** (cappedAttempt - 1);
  const jitter = Math.floor(Math.random() * 40);
  return exponential + jitter;
}

export async function retryImmediately<T>(
  operation: () => Promise<T>,
  maxAttempts = 3
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt < maxAttempts) {
        await sleep(nextBackoffDelayMs(attempt));
      }
    }
  }

  throw lastError;
}
