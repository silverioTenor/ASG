import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordPage } from './password.page';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MessageService } from '../../services/message.service';
import { KeyboardVisibilityService } from '../../services/keyboard-visibility.service';
import { BehaviorSubject } from 'rxjs';

describe('PasswordPage', () => {
  let component: PasswordPage;
  let fixture: ComponentFixture<PasswordPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PasswordPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { forgotPassword: () => Promise.resolve() } },
        { provide: MessageService, useValue: { presentLoading: () => Promise.resolve(), presentToast: () => Promise.resolve(), presentAlert: () => Promise.resolve(), loading: { dismiss: () => Promise.resolve() } } },
        { provide: KeyboardVisibilityService, useValue: { initialize: () => Promise.resolve(), visible$: new BehaviorSubject(false) } }
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PasswordPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
