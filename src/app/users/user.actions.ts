import { createAction, props } from "@ngrx/store";
import { User } from "../models/user";

/* These actions will be processed by reducers */
export const AddUser = createAction('[User] Add User', props<User>());
export const RemoveUser = createAction('[User] Remove User', props<{userId: String}>());