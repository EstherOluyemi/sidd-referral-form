import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralForm } from './referral-form';

describe('ReferralForm', () => {
  let component: ReferralForm;
  let fixture: ComponentFixture<ReferralForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReferralForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReferralForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
