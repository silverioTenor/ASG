import { Component } from '@angular/core';

import { Platform } from '@ionic/angular/lazy';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
// import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})
export class AppComponent {
  public appPages: Array<{
    title: string;
    url?: string;
    icon?: string;
    open?: boolean;
    children?: Array<{ title: string; url: string; icon: string }>;
  }> = [
    {
      title: 'Home',
      url: '/home',
      icon: 'home'
    },
    {
      title: 'Serviços',
      url: '/services',
      icon: 'briefcase'
    },
    {
      title: 'Administrador',
      children: [
        {
          title: 'Produtos',
          url: '/products',
          icon: 'briefcase'
        }
      ]
    }
  ];

  constructor(
    private platform: Platform,
    private authService: AuthService,
    private router: Router
  ) {
    this.initializeApp();
  }

  async initializeApp() {
    await this.platform.ready();
    if (Capacitor.isNativePlatform()) {
      await StatusBar.setStyle({ style: Style.Default });
      await SplashScreen.hide();
    }
  }

  async logout() {
    try {
      await this.authService.logout();
      await this.router.navigate(['/login']);
    } catch (error) {
      console.error(error);
    }
  }
}
