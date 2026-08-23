import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectError, selectIsLoading, selectUser } from './store/user.selector';
import { loadUsers } from './store/user.actions';
import { AsyncPipe, CommonModule } from '@angular/common';
import { UserState } from './store/user.reducer';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';

export interface AppState {
  users: UserState
}
@Component({
  selector: 'app-users',
  imports: [
    CommonModule,
    AsyncPipe],
  templateUrl: './users.html',
  styleUrl: './users.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Users {
  store = inject(Store<AppState>)
  users$: Observable<User[]> = this.store.select(selectUser);
  isLoading$ = this.store.select(selectIsLoading);
  error$ = this.store.select(selectError)


  constructor(){
    console.log(this.users$)
  }

  ngOnInit(){
    this.loadUsers();
  }


  loadUsers(){
    this.store.dispatch(loadUsers())
  }
}
