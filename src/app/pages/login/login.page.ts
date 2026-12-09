import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SwiperContainer } from 'swiper/element';
import { User } from 'src/app/model/user';
import { MessageService } from 'src/app/services/message.service';
import { AuthService } from 'src/app/services/auth.service';
import { KeyboardVisibilityService } from 'src/app/services/keyboard-visibility.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  @ViewChild('loginSwiper') loginSwiper?: ElementRef<SwiperContainer>;

  public userLogin: User = {};
  public userRegister: User = {};
  public activeMode: 'login' | 'register' = 'login';
  constructor(
    public auth: AuthService,
    public msg: MessageService,
    public keyboardVisibility: KeyboardVisibilityService,
    private router: Router
  ) { }

  async ngOnInit() {
    await this.keyboardVisibility.initialize();
  }

  private getErrorCode(error: unknown): string | undefined {
    if (typeof error === 'object' && error !== null && 'code' in error) {
      return String((error as { code?: unknown }).code);
    }
    return undefined;
  }

  setMode(mode: 'login' | 'register') {
    this.activeMode = mode;
    this.loginSwiper?.nativeElement.swiper?.slideTo(mode === 'login' ? 0 : 1);
  }

  onSlideChange() {
    this.activeMode = this.loginSwiper?.nativeElement.swiper?.activeIndex === 1 ? 'register' : 'login';
  }

  private async navigateHome() {
    try {
      const navigated = await this.router.navigateByUrl('/home', { replaceUrl: true });
      if (!navigated) throw new Error('Navigation to home was cancelled.');
    } catch (error) {
      console.error(error);
      await this.msg.presentToast('Autenticação realizada, mas não foi possível abrir a página inicial.');
    }
  }

  async login() {
    await this.msg.presentLoading();

    try {
      await this.auth.login(this.userLogin);
      await this.navigateHome();
    } catch (error) {
      let message = 'Não foi possível entrar. Tente novamente!';

      switch (this.getErrorCode(error)) {
        case 'auth/argument-error':
          message = 'Os campos estão vazios ou não foram preenchidos corretamente.'
          break;
        
        case 'auth/invalid-email':
          message = 'O formato de e-mail informado é inválido!'
          break;

        case 'auth/invalid-password':
          message = 'A senha precisa ter ao menos 6 caracteres!'
          break;

        case 'auth/user-not-found':
          message = 'O usuário informado não existe!'
          break;
      }

      this.msg.presentToast(message);
    } finally {
      this.msg.loading.dismiss();
    }
  }

  async register() {
    await this.msg.presentLoading();

    try {
      await this.auth.register(this.userRegister);
      await this.navigateHome();
    } catch (error) {
      let message = 'Não foi possível concluir o cadastro!';

      switch (this.getErrorCode(error)) {
        case 'auth/argument-error':
          message = 'Os campos estão vazios ou não foram preenchidos corretamente.'
          break;
        
        case 'auth/email-already-in-use':
          message = 'O e-mail informado já está sendo usado!'
          break;

        case 'auth/invalid-email':
          message = 'O formato de e-mail informado é inválido!'
          break;

        case 'auth/invalid-password':
          message = 'A senha precisa ter ao menos 6 caracteres!'
          break;
      }

      this.msg.presentToast(message);
    } finally {
      this.msg.loading.dismiss();
    }
  }

}
