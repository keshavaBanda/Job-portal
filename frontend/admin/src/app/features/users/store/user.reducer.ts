import { createReducer, on } from "@ngrx/store";
import { loadUsers, loadUsersFailure, loadUsersSuccess } from "./user.actions";
import { User } from "../../../models/user.model";

export interface UserState {
    users: User[],
    isLoading: boolean,
    error: string | null,

}

const initialState: UserState = {
    users: [],
    isLoading: false,
    error: null
}

export const userReducer = createReducer(
    initialState,
    on(loadUsers, (state) => ({
        ...state,
        isLoading: true
    }
    )),

    on(loadUsersSuccess, (state, { users }) => (
        {
            ...state,
            users,
            isLoading: false
        }
    )),

    on(loadUsersFailure, (state, { error }) => (
        {
            ...state,
            error,
            isLoading: false
        }
    ))
)

