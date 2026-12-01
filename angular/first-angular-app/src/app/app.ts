import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from './dummy-users';

@Component({
  imports: [RouterOutlet, Header, User],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  users = DUMMY_USERS;

  onSelectUser(id: string) {
    console.log('id: ', id);
  }
}
