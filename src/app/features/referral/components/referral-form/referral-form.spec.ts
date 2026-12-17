import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { vi } from 'vitest';
import { ReferralFormComponent } from './referral-form';
import { ReferralService } from '../../../../core/services/referral';
import { ReferralDraftService } from '../../../../core/services/referral-draft';
import { ReferralSubmissionResponse } from '../../../../core/services/referral';

describe('ReferralFormComponent', () => {
  let component: ReferralFormComponent;
  let fixture: ReturnType<typeof TestBed.createComponent<ReferralFormComponent>>;

  let referralService: {
    submitReferral: ReturnType<typeof vi.fn>;
  };

  let draftService: {
    getDraft: ReturnType<typeof vi.fn>;
    saveDraft: ReturnType<typeof vi.fn>;
    clearDraft: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    referralService = {
      submitReferral: vi.fn(),
    };

    draftService = {
      getDraft: vi.fn().mockReturnValue(null),
      saveDraft: vi.fn(),
      clearDraft: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ReferralFormComponent],
      providers: [
        { provide: ReferralService, useValue: referralService },
        { provide: ReferralDraftService, useValue: draftService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReferralFormComponent);
    component = fixture.componentInstance;
  });

  const validReferralData = {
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

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should not submit an invalid form', () => {
    component.submitReferral();

    expect(referralService.submitReferral).not.toHaveBeenCalled();
  });

  it('should activate the loading state during submission', () => {
    const response = new Subject<ReferralSubmissionResponse>();

    component.referralForm.setValue(validReferralData);
    referralService.submitReferral.mockReturnValue(response);

    component.submitReferral();

    expect(component.submitting).toBe(true);

    response.next({
      referenceNumber: 'REF-123456-7890',
      message: 'Your referral has been submitted successfully.',
    });
    response.complete();
  });

  it('should display an error when submission fails', () => {
    component.referralForm.setValue(validReferralData);

    referralService.submitReferral.mockReturnValue(
      throwError(() => new Error('Submission failed'))
    );

    component.submitReferral();

    expect(component.submitting).toBe(false);
    expect(component.submissionError).toBe(
      'We could not process your referral. Please try again.'
    );
  });

  it('should successfully retry after a failed submission', () => {
    component.referralForm.setValue(validReferralData);

    referralService.submitReferral
      .mockReturnValueOnce(
        throwError(() => new Error('Submission failed'))
      )
      .mockReturnValueOnce(
        of({
          referenceNumber: 'REF-123456-7890',
          message: 'Your referral has been submitted successfully.',
        })
      );

    component.submitReferral();

    expect(component.submissionError).toBeTruthy();

    component.submitReferral();

    expect(component.referenceNumber).toBe('REF-123456-7890');
    expect(component.submissionError).toBe('');
    expect(component.submitting).toBe(false);
    expect(component.currentStep).toBe(4);
    expect(draftService.clearDraft).toHaveBeenCalled();
    expect(component.referralForm.value.referrer?.fullName).toBe('');
  });
});
