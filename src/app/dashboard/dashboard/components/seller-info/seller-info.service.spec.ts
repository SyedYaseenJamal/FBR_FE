import { TestBed } from '@angular/core/testing';

import { SellerInfoService } from './seller-info.service';

describe('SellerInfoService', () => {
  let service: SellerInfoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SellerInfoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
