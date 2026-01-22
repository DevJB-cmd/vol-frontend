import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAvion } from './list-avion';

describe('ListAvion', () => {
  let component: ListAvion;
  let fixture: ComponentFixture<ListAvion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAvion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAvion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
