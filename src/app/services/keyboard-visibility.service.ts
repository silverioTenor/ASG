import { Injectable } from '@angular/core';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import { Keyboard } from '@capacitor/keyboard';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class KeyboardVisibilityService {
  private readonly visibleSubject = new BehaviorSubject(false);
  readonly visible$ = this.visibleSubject.asObservable();
  private listenerInitialization?: Promise<void>;
  private listeners: PluginListenerHandle[] = [];

  initialize(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return Promise.resolve();
    if (this.listenerInitialization) return this.listenerInitialization;

    this.listenerInitialization = Promise.all([
      Keyboard.addListener('keyboardWillShow', () => this.visibleSubject.next(true)),
      Keyboard.addListener('keyboardWillHide', () => this.visibleSubject.next(false))
    ]).then(listeners => {
      this.listeners = listeners;
    });

    return this.listenerInitialization;
  }
}
