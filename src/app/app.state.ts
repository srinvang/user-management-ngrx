import { User } from './models/user';

/* AppState is immutable, we cannot directly change AppState. We update it with ngrx flow */
export interface AppState {
    user: User[]
}
