import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map } from 'rxjs/operators';

import { loadUsers, loadUsersSuccess } from './user.actions';
import { MOCK_USERS } from '../mock/users.mock';

@Injectable()
export class UserEffects {

    private actions$ = inject(Actions);

    loadUsers$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadUsers),
            map(() =>
                loadUsersSuccess({
                    users: MOCK_USERS.data
                })
            )
        )
    );


}