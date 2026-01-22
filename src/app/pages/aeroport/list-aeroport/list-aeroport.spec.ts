import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAeroport } from './list-aeroport';

describe('ListAeroport', () => {
  let component: ListAeroport;
  let fixture: ComponentFixture<ListAeroport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAeroport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAeroport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
