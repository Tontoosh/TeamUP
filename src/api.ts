import { api } from './api-request';

export { api };
export { formatDate as date, splitList } from './format-values';

// Serialize request payloads consistently for JSON mutations.
export const post = <T = { ok: boolean }>(path: string, payload: unknown = {}) =>
  api<T>(path, { method: 'POST', body: JSON.stringify(payload) });
export const patch = <T = { ok: boolean }>(path: string, payload: unknown = {}) =>
  api<T>(path, { method: 'PATCH', body: JSON.stringify(payload) });
