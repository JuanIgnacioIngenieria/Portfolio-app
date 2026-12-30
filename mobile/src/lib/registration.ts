import { z } from 'zod';

export const emptyRegistration = {
  fullName: '',
  username: '',
  email: '',
  password: '',
  repeatPassword: '',
  age: '',
};

export type RegistrationValues = typeof emptyRegistration;
export type RegistrationErrors = Partial<Record<keyof RegistrationValues, string>>;
export type NewPasswordErrors = Pick<RegistrationErrors, 'password' | 'repeatPassword'>;

const AGE_ERROR = 'Introduce una edad entre 18 y 120 años.';
const MISMATCH_ERROR = 'Las contraseñas no coinciden.';
const PASSWORD_ERROR = 'Usa de 8 a 72 caracteres, con letras y números.';

const passwordSchema = z
  .string()
  .min(8, PASSWORD_ERROR)
  .max(72, PASSWORD_ERROR)
  .regex(/\p{L}/u, PASSWORD_ERROR)
  .regex(/\d/, PASSWORD_ERROR);

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Introduce un correo válido.'));

const registrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Introduce entre 2 y 80 caracteres.')
    .max(80, 'Introduce entre 2 y 80 caracteres.'),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_.]{3,20}$/, 'Usa de 3 a 20 letras sin acentos, números, "_" o ".".'),
  email: emailSchema,
  password: passwordSchema,
  age: z
    .string()
    .trim()
    .regex(/^\d{1,3}$/, AGE_ERROR)
    .transform(Number)
    .pipe(z.number().min(18, AGE_ERROR).max(120, AGE_ERROR)),
});

export type Registration = z.output<typeof registrationSchema>;

type ValidationResult =
  | { success: true; data: Registration }
  | { success: false; errors: RegistrationErrors };

export function validateRegistration(values: RegistrationValues): ValidationResult {
  const result = registrationSchema.safeParse(values);
  const errors: RegistrationErrors = {};

  for (const issue of result.error?.issues ?? []) {
    const field = issue.path[0] as keyof RegistrationValues;
    errors[field] ??= issue.message;
  }
  if (values.repeatPassword !== values.password) {
    errors.repeatPassword = MISMATCH_ERROR;
  }

  if (!result.success || errors.repeatPassword) {
    return { success: false, errors };
  }
  return { success: true, data: result.data };
}

/** Returns null when both values are valid. */
export function validateNewPassword(
  password: string,
  repeatPassword: string,
): NewPasswordErrors | null {
  const errors: NewPasswordErrors = {};
  if (!passwordSchema.safeParse(password).success) {
    errors.password = PASSWORD_ERROR;
  }
  if (repeatPassword !== password) {
    errors.repeatPassword = MISMATCH_ERROR;
  }
  return Object.keys(errors).length > 0 ? errors : null;
}
