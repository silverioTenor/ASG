import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsPage } from './products.page';
import { ProductService } from '../../services/product.service';
import { MessageService } from '../../services/message.service';
import { of } from 'rxjs';

describe('ProductsPage', () => {
  let component: ProductsPage;
  let fixture: ComponentFixture<ProductsPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ProductsPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: ProductService, useValue: { getProducts: () => of([{ id: 'a', name: 'Produto A' }]) } },
        { provide: MessageService, useValue: { presentToast: jasmine.createSpy('presentToast') } }
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should refresh the product list and complete the refresher', async () => {
    const complete = jasmine.createSpy('complete');

    await component.doRefresh({ target: { complete } });

    expect(component.products).toEqual([{ id: 'a', name: 'Produto A' }]);
    expect(complete).toHaveBeenCalled();
  });
});
