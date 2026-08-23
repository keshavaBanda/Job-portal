import { Injectable } from "@angular/core";
import { Observable, of, delay, BehaviorSubject } from "rxjs";
import { MOCK_USERS } from "../mock/users.mock";
import { UsersResponse } from "../../../models/user.model";

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private userSubject = new BehaviorSubject("fjdskfjsdj");
    user$ = this.userSubject.asObservable();

    updateUser() {
        this.userSubject.next("Keshava Nanda")
    }

    getCurrentUser() {
        return this.user$;
    }

    getUsers(): Observable<UsersResponse> {
        return of(MOCK_USERS).pipe(
            delay(1000)
        );
    }
}
