export type StandardResponse<T = unknown> = {
  code: string;
  message: string;
  data: T;
};

export function createResponse<T>(code: string, message: string, data: T): StandardResponse<T> {
  return { code, message, data };
}
