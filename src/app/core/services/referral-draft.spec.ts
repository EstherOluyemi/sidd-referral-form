import { TestBed } from '@angular/core/testing';
import { ReferralDraft } from './referral-draft';

describe('ReferralDraft', () => {
  let service: ReferralDraft;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReferralDraft);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
