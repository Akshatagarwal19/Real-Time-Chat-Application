# Real-Time Chat Application

A real-time multi-room chat application built using React, Node.js, Express, and Socket.IO with modern UI and live messaging features.

## Features

- Real-time messaging using Socket.IO
- Multi-room chat support
- Dynamic room switching
- Online users tracking
- Typing indicators
- Join/leave system messages
- Avatar-based chat UI
- Timestamped messages
- Auto-scroll functionality
- Responsive modern interface

## Tech Stack

### Frontend
- React
- CSS
- Socket.IO Client

### Backend
- Node.js
- Express.js
- Socket.IO

---

## Project Structure

```bash
chat-app/
├── backend/
├── frontend/
└── README.md
```

---

## Run Locally

### 1. Clone Repository

```bash
git clone <your-repo-url>
```

---

### 2. Start Backend

```bash
cd backend
npm install
node server.js
```

Backend runs on:

```bash
http://localhost:5000
```

---

### 3. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

## Notes

- This project currently uses in-memory room and message handling.
- No database or authentication system is used.
- Messages are not persisted after refresh/server restart.

---

## Future Improvements

- Message persistence with MongoDB
- Authentication system
- Private messaging
- Notifications
- File/image sharing
- Deployment

---

### Screenshots

### Login Page
![Login](./frontend/screenshots/login.png)

### Chat Interface
![Chat](./frontend/screenshots/chat.png)

---

## Author

Akshat Agarwal
