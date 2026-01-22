import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVol } from './create-vol';

describe('CreateVol', () => {
  let component: CreateVol;
  let fixture: ComponentFixture<CreateVol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
