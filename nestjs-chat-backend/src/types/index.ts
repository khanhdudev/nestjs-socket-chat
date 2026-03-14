export type User = {
  id: string;
  username: string;
};

export type Room = {
  name: string;
  users: User[];
};

export type Message = {
  sender: string;
  content: string;
  room: string;
};