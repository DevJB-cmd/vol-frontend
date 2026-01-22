import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAeroport } from './create-aeroport';

describe('CreateAeroport', () => {
  let component: CreateAeroport;
  let fixture: ComponentFixture<CreateAeroport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAeroport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAeroport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
