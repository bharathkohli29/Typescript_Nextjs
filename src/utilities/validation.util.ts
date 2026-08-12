export class ValidationUtil {
  public static isValidEmail(email: string): boolean {
    if (!email || typeof email !== 'string') return false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim());
  }

  public static isNonEmptyString(val: unknown): boolean {
    return typeof val === 'string' && val.trim().length > 0;
  }

  public static isPositiveNumber(val: unknown): boolean {
    return typeof val === 'number' && !isNaN(val) && val > 0;
  }
}
