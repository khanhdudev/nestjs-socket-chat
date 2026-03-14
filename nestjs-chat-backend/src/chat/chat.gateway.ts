import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JoinRoomDto } from './dto/join-room.dto';

@WebSocketGateway({ cors: true })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server!: Server;

  constructor(private readonly chatService: ChatService) {
    console.log("🚀 ChatGateway initialized");
  }

  handleConnection(socket: Socket) {
    console.log("aaaaa");
    
    console.log(`✅ User connected: ${socket.id}`);
  }

  handleDisconnect(socket: Socket) {
    this.chatService.removeUser(socket.id);
    console.log(`❌ User disconnected: ${socket.id}`);
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() data: JoinRoomDto,
    @ConnectedSocket() socket: Socket
  ) {
    console.log("🔵 joinRoom handler called");
    console.log("📌 Socket ID:", socket.id);
    console.log("📌 Data received:", data);
    console.log("📌 Username:", data.username);
    console.log("📌 RoomName:", data.roomName);
    
    this.chatService.addUser(socket.id, data.username, data.roomName);
    console.log("✅ User added to service");
    
    socket.join(data.roomName);
    console.log("✅ Socket joined room:", data.roomName);
    
    console.log(`${data.roomName} joined by ${data.username}`);
    
    this.server.to(data.roomName).emit('userJoined', { 
      username: data.username, 
      message: `${data.username} joined the room` 
    });
    console.log("✅ Broadcast sent to room");
    
    return "Joined room successfully";
  }

  @SubscribeMessage('sendMessage')
  handleSendMessage(
    @MessageBody() data: CreateMessageDto,
    @ConnectedSocket() socket: Socket
  ) {
    const message = {
      sender: data.sender,
      content: data.content,
      room: data.room,
    };

    this.chatService.addMessage(message);
    this.server.to(data.room).emit('newMessage', message);
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(
    @MessageBody() data: { room: string },
    @ConnectedSocket() socket: Socket
  ) {
    const user = this.chatService.getUser(socket.id);
    if (user) {
      socket.leave(data.room);
      this.chatService.removeUserFromRoom(socket.id, data.room);
      
      // Notify remaining users in the room
      this.server.to(data.room).emit('userLeft', { 
        username: user.username,
        message: `${user.username} left the room`
      });
      
      // Notify the leaving user
      socket.emit('leftRoom', { room: data.room });
    }
  }
}