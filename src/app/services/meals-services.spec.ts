import { TestBed } from '@angular/core/testing';

import { MealsServices } from './meals-services';

describe('MealsServices', () => {
  let service: MealsServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MealsServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
