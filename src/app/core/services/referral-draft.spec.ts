import { TestBed } from '@angular/core/testing';
import { ReferralDraftService } from './referral-draft';
import { ReferralForm } from '../models/referral-form';

describe('ReferralDraftService', () => {
  let service: ReferralDraftService;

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

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReferralDraftService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should save referral details to localStorage', () => {
    service.saveDraft(referralData);

    const savedDraft = JSON.parse(
      localStorage.getItem('referral-draft')!
    );

    expect(savedDraft.referrer.fullName).toBe('Test User');
    expect(savedDraft.business.businessName).toBe('Test Business');
  });

  it('should restore a previously saved draft', () => {
    service.saveDraft(referralData);

    const draft = service.getDraft();

    expect(draft).toEqual({
      referrer: {
        fullName: 'Test User',
        email: 'test@example.com',
        phoneNumber: '08012345678',
      },
      business: {
        businessName: 'Test Business',
        email: 'business@example.com',
        phoneNumber: '08112345678',
      },
    });
  });

  it('should never save the BVN in the draft', () => {
    service.saveDraft(referralData);

    const savedDraft = localStorage.getItem('referral-draft');

    expect(savedDraft).not.toContain('12345678901');
    expect(savedDraft).not.toContain('bvn');
  });

  it('should remove a saved draft when cleared', () => {
    service.saveDraft(referralData);

    service.clearDraft();

    expect(localStorage.getItem('referral-draft')).toBeNull();
  });

  it('should return null when no draft exists', () => {
    expect(service.getDraft()).toBeNull();
  });
});
