import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAvion } from './create-avion';

describe('CreateAvion', () => {
  let component: CreateAvion;
  let fixture: ComponentFixture<CreateAvion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAvion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAvion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
