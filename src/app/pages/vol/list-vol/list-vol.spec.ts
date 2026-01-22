import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListVol } from './list-vol';

describe('ListVol', () => {
  let component: ListVol;
  let fixture: ComponentFixture<ListVol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListVol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListVol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
