import { Injectable } from '@angular/core';
import { BusinessDetails, ReferrerDetails, ReferralForm } from '../models/referral-form';

export type ReferralDraft = {
  referrer: Pick<ReferrerDetails, 'fullName' | 'email' | 'phoneNumber'>;
  business: Pick<BusinessDetails, 'businessName' | 'email' | 'phoneNumber'>;
};

@Injectable({
  providedIn: 'root',
})
export class ReferralDraftService {
  private readonly storageKey = 'referral-draft';

  saveDraft(data: ReferralForm): void {
    const draft: ReferralDraft = {
      referrer: {
        fullName: data.referrer.fullName,
        email: data.referrer.email,
        phoneNumber: data.referrer.phoneNumber,
      },
      business: {
        businessName: data.business.businessName,
        email: data.business.email,
        phoneNumber: data.business.phoneNumber,
      },
    };

    try {
      if (typeof localStorage === 'undefined') return;

      localStorage.setItem(this.storageKey, JSON.stringify(draft));
    } catch {
      return;
    }
  }

  getDraft(): ReferralDraft | null {
    try {
      if (typeof localStorage === 'undefined') return null;

      const savedDraft = localStorage.getItem(this.storageKey);

      return savedDraft ? JSON.parse(savedDraft) as ReferralDraft : null;
    } catch {
      return null;
    }
  }

  clearDraft(): void {
    try {
      if (typeof localStorage === 'undefined') return;

      localStorage.removeItem(this.storageKey);
    } catch {
      return;
    }
  }
}
