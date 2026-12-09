import { CUSTOM_ELEMENTS_SCHEMA, ElementRef } from '@angular/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { LoginPage } from './login.page';
import { AuthService } from '../../services/auth.service';
import { MessageService } from '../../services/message.service';
import { KeyboardVisibilityService } from '../../services/keyboard-visibility.service';
import { BehaviorSubject } from 'rxjs';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;
  let router: { navigateByUrl: jasmine.Spy };

  beforeEach(waitForAsync(() => {
    router = { navigateByUrl: jasmine.createSpy('navigateByUrl').and.resolveTo(true) };
    TestBed.configureTestingModule({
      declarations: [ LoginPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: AuthService, useValue: { login: () => Promise.resolve(), register: () => Promise.resolve() } },
        { provide: MessageService, useValue: { presentLoading: () => Promise.resolve(), presentToast: () => Promise.resolve(), loading: { dismiss: () => Promise.resolve() } } },
        { provide: KeyboardVisibilityService, useValue: { initialize: () => Promise.resolve(), visible$: new BehaviorSubject(false) } },
        { provide: Router, useValue: router }
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to the selected login mode', () => {
    const swiper = document.createElement('swiper-container');
    const slideTo = jasmine.createSpy('slideTo');
    Object.defineProperty(swiper, 'swiper', {
      value: { slideTo, activeIndex: 0 },
      configurable: true
    });
    component.loginSwiper = new ElementRef(swiper);

    component.setMode('register');

    expect(component.activeMode).toBe('register');
    expect(slideTo).toHaveBeenCalledWith(1);
  });

  it('should keep the segment mode in sync with swipe navigation', () => {
    const swiper = document.createElement('swiper-container');
    Object.defineProperty(swiper, 'swiper', {
      value: { activeIndex: 1 },
      configurable: true
    });
    component.loginSwiper = new ElementRef(swiper);

    component.onSlideChange();

    expect(component.activeMode).toBe('register');
  });

  it('should navigate home after a successful login', async () => {
    await component.login();

    expect(router.navigateByUrl).toHaveBeenCalledWith('/home', { replaceUrl: true });
  });

  it('should navigate home after a successful registration', async () => {
    await component.register();

    expect(router.navigateByUrl).toHaveBeenCalledWith('/home', { replaceUrl: true });
  });
});
