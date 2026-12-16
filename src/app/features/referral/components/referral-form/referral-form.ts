import { Component,inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReferralForm } from '../../../../core/models/referral-form';
import { nigerianPhoneValidator, bvnValidator } from '../../../../core/validators/referral-validators';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-referral-form',
  styleUrl: './referral-form.css',
  templateUrl: './referral-form.html',
})
export class ReferralFormComponent {
  private readonly fb = inject(FormBuilder);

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

  get referralData(): ReferralForm {
    return this.referralForm.getRawValue();
  }
}