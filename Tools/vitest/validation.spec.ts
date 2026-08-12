import { describe, it, expect } from 'vitest';
import { ValidationUtil } from '../../src/utilities/validation.util';

describe('Vitest Suite: ValidationUtil', () => {
  it('should validate valid emails', () => {
    expect(ValidationUtil.isValidEmail('admin@nextjs.org')).toBe(true);
  });

  it('should reject invalid emails', () => {
    expect(ValidationUtil.isValidEmail('invalid')).toBe(false);
  });

  it('should validate non empty strings', () => {
    expect(ValidationUtil.isNonEmptyString('Next.js')).toBe(true);
    expect(ValidationUtil.isNonEmptyString('  ')).toBe(false);
  });
});
