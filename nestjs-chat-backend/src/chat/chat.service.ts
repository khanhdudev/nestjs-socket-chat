import { Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface';
import { Room } from './interfaces/room.interface';
import { Message } from './interfaces/message.interface';

@Injectable()
export class ChatService {
  private users: Map<string, User> = new Map();
  private rooms: Map<string, Room> = new Map();
  private messages: Message[] = [];

  addUser(socketId: string, username: string, room: string): void {
    if (!this.rooms.has(room)) {
      this.rooms.set(room, { name: room, users: [] });
    }

    const user: User = { socketId, username, room };
    this.users.set(socketId, user);
    this.rooms.get(room)!.users.push(user);
  }

  removeUser(socketId: string): void {
    const user = this.users.get(socketId);
    if (user) {
      this.removeUserFromRoom(socketId, user.room);
      this.users.delete(socketId);
    }
  }

  removeUserFromRoom(socketId: string, room: string): void {
    const roomData = this.rooms.get(room);
    if (roomData) {
      roomData.users = roomData.users.filter((u) => u.socketId !== socketId);

// Remove room if empty
      if (roomData.users.length === 0) {
        this.rooms.delete(room);
        console.log(`Room "${room}" deleted (no users remaining)`);
      }
    }
  }

  getUser(socketId: string): User | undefined {
    return this.users.get(socketId);
  }

  addMessage(message: Message): void {
    this.messages.push(message);
  }

  getRoomUsers(room: string): User[] {
    return this.rooms.get(room)?.users || [];
  }
}