import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "./user.reducer";

export const selectUserState = createFeatureSelector<UserState>('users')

export const selectUser = createSelector(
    selectUserState,
    state=> state.users
);

export const selectIsLoading = createSelector(
  selectUserState,
  state => state.isLoading
);

export const selectError = createSelector(
  selectUserState,
  state => state.error
);