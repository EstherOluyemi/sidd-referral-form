import { firstValueFrom } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { ReferralService } from './referral';
import { ReferralForm } from '../models/referral-form';

describe('ReferralService', () => {
  let service: ReferralService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReferralService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a successful submission response with a reference number', async () => {
    const referralData: ReferralForm = {
      referrer: {
        fullName: 'Test User',
        email: 'test@example.com',
        phoneNumber: '08012345678',
      },
      business: {
        businessName: 'Test Business',
        email: 'business@example.com',
        phoneNumber: '08112345678',
        bvn: '12345678901',
      },
    };

    const response = await firstValueFrom(
      service.submitReferral(referralData)
    );

    expect(response.message).toBe(
      'Your referral has been submitted successfully.'
    );

    expect(response.referenceNumber).toMatch(
      /^REF-\d{6}-\d{4}$/
    );
  });
});
