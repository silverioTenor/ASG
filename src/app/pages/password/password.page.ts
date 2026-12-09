import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { MessageService } from 'src/app/services/message.service';
import { User } from 'src/app/model/user';
import { KeyboardVisibilityService } from 'src/app/services/keyboard-visibility.service';

@Component({
  selector: 'app-password',
  templateUrl: './password.page.html',
  styleUrls: ['./password.page.scss'],
  standalone: false
})
export class PasswordPage implements OnInit {

  public userPassword: User = {};

  constructor(
    public auth: AuthService,
    public msg: MessageService,
    public router: Router,
    public keyboardVisibility: KeyboardVisibilityService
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

  async forgotPassword() {
    await this.msg.presentLoading();

    try {
      await this.auth.forgotPassword(this.userPassword);
      
      this.msg.presentAlert('Um link para redefinição de senha foi enviado ao e-mail cadastrado!');

      this.router.navigate(['../']);
    } catch (error) {
      let message = 'Não foi possível enviar o e-mail de recuperação!';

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
      // console.error(error);
    } finally {
      this.msg.loading.dismiss();
    }
  }

}
