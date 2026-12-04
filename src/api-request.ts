// Send a same-origin API request and translate connection or response errors for the user.
export async function api<T = { ok: boolean }>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      credentials: 'same-origin',
      ...options,
      headers:
        options.body instanceof FormData
          ? options.headers
          : { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('Сервертэй холбогдож чадсангүй. Сүлжээгээ шалгаад дахин оролдоно уу.');
  }
  let responseBody;
  try {
    responseBody = await response.json();
  } catch {
    throw new Error('Серверээс буруу хариу ирлээ. Дахин оролдоно уу.');
  }
  if (!response.ok) throw new Error(responseBody.message || 'Алдаа гарлаа. Дахин оролдоно уу.');
  return responseBody;
}
