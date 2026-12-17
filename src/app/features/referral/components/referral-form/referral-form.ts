import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReferralForm } from '../../../../core/models/referral-form';
import { ReferralDraftService } from '../../../../core/services/referral-draft';
import { ReferralService } from '../../../../core/services/referral';
import {
  nigerianPhoneValidator,
  bvnValidator,
} from '../../../../core/validators/referral-validators';

@Component({
  selector: 'app-referral-form',
  imports: [ReactiveFormsModule],
  templateUrl: './referral-form.html',
  styleUrl: './referral-form.css',
})
export class ReferralFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly draftService = inject(ReferralDraftService);
  private readonly referralService = inject(ReferralService);
  private readonly cdr = inject(ChangeDetectorRef);

  currentStep = 1;
  submitting = false;
  submissionError = '';
  referenceNumber = '';
  submissionMessage = '';

  referralForm = this.fb.nonNullable.group({
    referrer: this.fb.nonNullable.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, nigerianPhoneValidator]],
    }),
    business: this.fb.nonNullable.group({
      businessName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, nigerianPhoneValidator]],
      bvn: ['', [Validators.required, bvnValidator]],
    }),
  });

  constructor() {
    this.restoreDraft();

    this.referralForm.valueChanges.subscribe(() => {
      this.saveDraft();
    });
  }

  get referralData(): ReferralForm {
    return this.referralForm.getRawValue();
  }

  get maskedBvn(): string {
    return `•••••••${this.referralData.business.bvn.slice(-4)}`;
  }

  private saveDraft(): void {
    this.draftService.saveDraft(this.referralData);
  }

  private restoreDraft(): void {
    const draft = this.draftService.getDraft();

    if(!draft) return;

    this.referralForm.patchValue(draft);
  }

  continue(): void {
    const referrerGroup = this.referralForm.controls.referrer;

    referrerGroup.markAllAsTouched();

    if (referrerGroup.invalid) {
      return;
    }

    this.currentStep = 2;
  }

  goBack(): void {
    this.currentStep = 1;
  }

  continueToReview(): void {
    const businessGroup = this.referralForm.controls.business;

    businessGroup.markAllAsTouched();

    if (businessGroup.invalid) {
      return;
    }

    this.currentStep = 3;
  }

  editReferrerDetails(): void {
    this.currentStep = 1;
  }

  editBusinessDetails(): void {
    this.currentStep = 2;
  }

  
  submitReferral(): void {
    if (this.referralForm.invalid || this.submitting) return;

    this.submitting = true;
    this.submissionError = '';
    this.cdr.markForCheck();

    this.referralService.submitReferral(this.referralData).subscribe({
      next: (response) => {
        this.referenceNumber = response.referenceNumber;
        this.submissionMessage = response.message;
        this.submitting = false;

        this.draftService.clearDraft();
        this.referralForm.reset(undefined, { emitEvent: false });

        this.currentStep = 4;
        this.cdr.markForCheck();
      },
      error: () => {
        this.submitting = false;
        this.submissionError =
          'We could not process your referral. Please try again.';

        this.cdr.markForCheck();
      },
    });
  }

}
