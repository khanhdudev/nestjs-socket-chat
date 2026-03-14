import { User } from './user.interface';

export interface Room {
  name: string;
  users: User[];
}