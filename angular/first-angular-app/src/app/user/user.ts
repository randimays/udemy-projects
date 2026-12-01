import { Component, Input, Output, EventEmitter, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.scss',
  templateUrl: './user.html',
})
export class User {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) name!: string;
  @Output() select = new EventEmitter();
  select = output();

  get imagePath() {
    return `/users/${this.avatar}`;
  }

  onSelectUser() {
    this.select.emit(this.id);
  }
}
