import { Routes } from '@angular/router';
import { ReferralFormComponent } from './features/referral/components/referral-form/referral-form';

export const routes: Routes = [
    {
    path: '',
    component: ReferralFormComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
