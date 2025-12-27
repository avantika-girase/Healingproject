import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealingSessionComponent } from './healing-session.component';

describe('HealingSessionComponent', () => {
  let component: HealingSessionComponent;
  let fixture: ComponentFixture<HealingSessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HealingSessionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HealingSessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
