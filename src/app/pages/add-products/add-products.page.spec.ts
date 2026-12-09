import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProductsPage } from './add-products.page';
import { Storage } from '@angular/fire/storage';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular/lazy';
import { AuthService } from '../../services/auth.service';
import { MessageService } from '../../services/message.service';
import { ProductService } from '../../services/product.service';

describe('AddProductsPage', () => {
  let component: AddProductsPage;
  let fixture: ComponentFixture<AddProductsPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AddProductsPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: Storage, useValue: {} },
        { provide: ActivatedRoute, useValue: { snapshot: { params: {} } } },
        { provide: NavController, useValue: { navigateBack: () => Promise.resolve() } },
        { provide: AuthService, useValue: { getCurrentUserId: () => Promise.resolve(null) } },
        { provide: MessageService, useValue: { presentLoading: () => Promise.resolve(), presentToast: () => Promise.resolve(), loading: { dismiss: () => Promise.resolve() } } },
        { provide: ProductService, useValue: { getProduct: () => ({ subscribe: () => ({ unsubscribe: () => undefined }) }), addProduct: () => Promise.resolve(), updateProduct: () => Promise.resolve() } }
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddProductsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should provide a products fallback for the back button', () => {
    const backButton = fixture.nativeElement.querySelector('ion-back-button');

    expect(backButton?.getAttribute('defaultHref')).toBe('/products');
  });
});
