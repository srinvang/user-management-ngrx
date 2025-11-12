import { createReducer, on } from "@ngrx/store";
import { AddUser, RemoveUser } from "./user.actions";
import { User } from '../models/user';

// This reducer will take care of only User segment of the appstate.. there can be multiple segments in state/store

export const initialState: Array<User> = [];

//reducer takes in current state and updated value and return new state
export const UserReducer = createReducer(
    initialState,
    on(AddUser, (state, {id, name, gender}) => [...state, {id, name, gender}]),
    on(RemoveUser, (state, {userId}) => state.filter(user => user.id != userId))
);