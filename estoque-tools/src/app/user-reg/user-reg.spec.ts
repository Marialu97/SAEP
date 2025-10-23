import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserReg } from './user-reg';

describe('UserReg', () => {
  let component: UserReg;
  let fixture: ComponentFixture<UserReg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserReg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserReg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
