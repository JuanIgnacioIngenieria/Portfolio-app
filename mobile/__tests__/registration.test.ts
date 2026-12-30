import {
  validateNewPassword,
  validateRegistration,
  type RegistrationValues,
} from '@/lib/registration';

const valid: RegistrationValues = {
  fullName: '  Ana Pérez ',
  username: 'Ana_Perez.1',
  email: ' Ana@Example.com ',
  password: 'secreta123',
  repeatPassword: 'secreta123',
  age: '18',
};

describe('validateRegistration', () => {
  it('accepts and normalizes valid data', () => {
    expect(validateRegistration(valid)).toEqual({
      success: true,
      data: {
        fullName: 'Ana Pérez',
        username: 'ana_perez.1',
        email: 'ana@example.com',
        password: 'secreta123',
        age: 18,
      },
    });
  });

  it.each<[keyof RegistrationValues, string]>([
    ['fullName', 'A'],
    ['fullName', 'a'.repeat(81)],
    ['username', 'ab'],
    ['username', 'a'.repeat(21)],
    ['username', 'ana pérez'],
    ['email', 'ana@'],
    ['age', '17'],
    ['age', '121'],
    ['age', '20.5'],
    ['age', ''],
  ])('rejects %s = "%s"', (field, value) => {
    const result = validateRegistration({ ...valid, [field]: value });
    expect(result).toEqual({ success: false, errors: { [field]: expect.any(String) } });
  });

  it.each(['abc123', 'onlyletters', '1234567890', `a1${'x'.repeat(71)}`])(
    'rejects weak or oversized password "%s"',
    (password) => {
      const result = validateRegistration({ ...valid, password, repeatPassword: password });
      expect(result).toEqual({ success: false, errors: { password: expect.any(String) } });
    },
  );

  it('reports a password mismatch together with other errors', () => {
    const result = validateRegistration({ ...valid, repeatPassword: 'otra12345', age: '5' });
    expect(result).toEqual({
      success: false,
      errors: { age: expect.any(String), repeatPassword: expect.any(String) },
    });
  });
});

describe('validateNewPassword', () => {
  it('applies the registration rules', () => {
    expect(validateNewPassword('secreta123', 'secreta123')).toBeNull();
    expect(validateNewPassword('corta1', 'corta1')).toEqual({ password: expect.any(String) });
    expect(validateNewPassword('secreta123', 'otra')).toEqual({
      repeatPassword: expect.any(String),
    });
  });
});
