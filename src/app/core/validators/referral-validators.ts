import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nigerianPhoneValidator: ValidatorFn = (
    control: AbstractControl
): ValidationErrors | null => {
    const value = control.value as string;

    if (!value) return null;

    const phoneNumber = value.replace(/[\s()-]/g, '');

    const nigerianPhonePattern =
    /^(?:(?:070|080|081|090|091)\d{8}|\+234(?:70|80|81|90|91)\d{8})$/;

  return nigerianPhonePattern.test(phoneNumber)
    ? null
    : { invalidNigerianPhone: true };
};

// BVN-style validator
export const bvnValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = control.value as string;

  if (!value) return null;

  const bvnPattern = /^\d{11}$/;

  return bvnPattern.test(value)
    ? null
    : { invalidBvn: true };
};
