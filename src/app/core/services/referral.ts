import { Injectable } from "@angular/core";
import { Observable, delay, of } from "rxjs";
import { ReferralForm } from "../models/referral-form";

export interface ReferralSubmissionResponse {
    referenceNumber: string;
    message: string;
}

@Injectable({
  providedIn: "root",
})
export class ReferralService {
    submitReferral(
        data: ReferralForm
    ): Observable<ReferralSubmissionResponse> {
        void data;

        const response: ReferralSubmissionResponse = {
            referenceNumber: this.generateReferenceNumber(),
            message: 'Your referral has been submitted successfully.',
        };

        return of(response).pipe(delay(1200));
    }

    private generateReferenceNumber(): string {
        const timestamp = Date.now().toString().slice(-6);
        const suffix = Math.floor(1000 + Math.random() * 9000);

        return `REF-${timestamp}-${suffix}`;
    }
}