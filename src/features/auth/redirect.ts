export function loginReturnPath(value: string | null): string {
  return value && /^\/(?![\/\\])[a-zA-Z0-9/_-]*$/.test(value) ? value : '/';
}
