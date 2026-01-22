import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAeroport } from './edit-aeroport';

describe('EditAeroport', () => {
  let component: EditAeroport;
  let fixture: ComponentFixture<EditAeroport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAeroport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditAeroport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
