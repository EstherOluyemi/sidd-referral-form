import { FormControl } from '@angular/forms';
import { nigerianPhoneValidator, bvnValidator } from './referral-validators';

describe('Nigerian Phone Validator', () => {
  it('should accept a valid Nigerian phone number', () => {
    const control = new FormControl('08012345678');

    expect(nigerianPhoneValidator(control)).toBeNull();
  });

  it('should accept a phone number with the +234 country code', () => {
    const control = new FormControl('+2348012345678');

    expect(nigerianPhoneValidator(control)).toBeNull();
  });

  it('should reject an invalid phone number', () => {
    const control = new FormControl('07012345');

    expect(nigerianPhoneValidator(control)).toEqual({
      invalidNigerianPhone: true,
    });
  });

  it('should allow empty values', () => {
    const control = new FormControl('');

    expect(nigerianPhoneValidator(control)).toBeNull();
  });
});

describe('BVN Validator', () => {
  it('should accept an 11-digit BVN', () => {
    const control = new FormControl('12345678901');

    expect(bvnValidator(control)).toBeNull();
  });

  it('should reject a BVN with fewer than 11 digits', () => {
    const control = new FormControl('1234567890');

    expect(bvnValidator(control)).toEqual({
      invalidBvn: true,
    });
  });

  it('should reject a BVN containing letters', () => {
    const control = new FormControl('1234567890A');

    expect(bvnValidator(control)).toEqual({
      invalidBvn: true,
    });
  });

  it('should allow empty values', () => {
    const control = new FormControl('');

    expect(bvnValidator(control)).toBeNull();
  });
});
