export const wait = (ms = 650) => new Promise((resolve) => setTimeout(resolve, ms));

export async function simulateRequest<T>(payload: T, fail = false): Promise<T> {
  await wait();
  if (fail) throw new Error('Simulated request failed');
  return payload;
}
