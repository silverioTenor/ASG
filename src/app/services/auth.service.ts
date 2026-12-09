import { User } from 'src/app/model/user';
import { Injectable } from '@angular/core';
import { Auth, authState, createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private afa: Auth
  ) { }

  login(user: User) {
    return signInWithEmailAndPassword(this.afa, user.email || '', user.password || '');
  }

  register(user: User) {
    return createUserWithEmailAndPassword(this.afa, user.email || '', user.password || '');
  }

  logout() {
    return signOut(this.afa);
  }

  getAuth() {
    return this.afa;
  }

  forgotPassword(user: User) {
    return sendPasswordResetEmail(this.afa, user.email || '');
  }

  getCurrentUserId() {
    return firstValueFrom(authState(this.afa)).then(user => user ? user.uid : null);
  }

}
