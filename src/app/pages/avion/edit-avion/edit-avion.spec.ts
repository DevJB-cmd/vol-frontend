import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAvion } from './edit-avion';

describe('EditAvion', () => {
  let component: EditAvion;
  let fixture: ComponentFixture<EditAvion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAvion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditAvion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
