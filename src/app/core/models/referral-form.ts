export interface ReferrerDetails {
  fullName: string;
  email: string;
  phoneNumber: string;
}

export interface BusinessDetails {
  businessName: string;
  email: string;
  phoneNumber: string;
  bvn: string;
}

export interface ReferralForm {
  referrer: ReferrerDetails;
  business: BusinessDetails;
}
