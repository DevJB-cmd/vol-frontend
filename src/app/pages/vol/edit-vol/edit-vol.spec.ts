import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVol } from './edit-vol';

describe('EditVol', () => {
  let component: EditVol;
  let fixture: ComponentFixture<EditVol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditVol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditVol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
