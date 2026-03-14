# Simple Real-Time Chat Room Backend

This project is a simple real-time chat room backend built with NestJS and Socket.IO. It allows users to connect, join rooms, send messages, and handle disconnections, all while storing users and rooms in memory.

## Features

- User connection handling
- Room joining and leaving
- Message broadcasting to all users in a room
- User disconnection handling

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd nestjs-chat-backend
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Application

To start the application, run the following command:

```
npm run start
```

The server will start on `http://localhost:3000`.

### Usage

Once the server is running, you can connect to it using a WebSocket client. You can join rooms and send messages according to the defined protocols in the application.

### API Endpoints

Currently, this application primarily uses WebSocket for real-time communication. There are no RESTful API endpoints defined.

### Contributing

Feel free to fork the repository and submit pull requests for any improvements or features you would like to add.

### License

This project is licensed under the MIT License.