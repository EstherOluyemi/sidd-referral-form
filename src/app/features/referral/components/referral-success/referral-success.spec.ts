import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralSuccess } from './referral-success';

describe('ReferralSuccess', () => {
  let component: ReferralSuccess;
  let fixture: ComponentFixture<ReferralSuccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReferralSuccess],
    }).compileComponents();

    fixture = TestBed.createComponent(ReferralSuccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
