import { Component } from '@angular/core';
import { Store, select } from '@ngrx/store';
import { User } from '../models/user';
import { AddUser, RemoveUser } from '../users/user.actions';
import { AppState } from '../app.state';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  users$: Observable<User[]>;
  constructor(private store: Store<AppState>){
    this.users$ = store.pipe(select('user'));
  }

  addUser(id: String, name: String, gender: String){
    this.store.dispatch(AddUser({id, name, gender}));
  }

  removeUser(userId: String){
    this.store.dispatch(RemoveUser({userId}));
  }

}
