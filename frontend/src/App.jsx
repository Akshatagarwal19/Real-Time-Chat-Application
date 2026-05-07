import { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import "./App.css";
// import MessageBubble from "./components/MessageBubble";
import Sidebar from "./components/Sidebar";
import RightSidebar from "./components/RightSidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  const socketRef = useRef(null);
  const getAvatar = (name) => {
    if (!name) return "?";

    return name.charAt(0).toUpperCase();
  };

  const getColor = (name) => {
    const colors = ["#4cafef", "#ff6b6b", "#6bcf63", "#f7b731", "#9b59b6"];
    let index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [messagesByRoom, setMessagesByRoom] = useState({});

  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState("");
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState(["general", "tech", "random"]);

  const typingTimeoutRef = useRef(null);
  const chatBodyRef = useRef(null); //  already added

  // Initialize socket ONCE
  useEffect(() => {
    socketRef.current = io("http://localhost:5000");

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    const handleMessage = (data) => {
      setMessagesByRoom((prev) => ({
        ...prev,
        [data.room]: [...(prev[data.room] || []), data],
      }));
    };

    const handleUsers = (usersList) => {
      setUsers(usersList);
    };

    const handleTyping = (data) => {
      if (data.user !== username) {
        setTypingUser(data.user);
        setIsTyping(true);
      }
    };

    const handleStopTyping = () => {
      setTypingUser("");
      setIsTyping(false);
    };

    socket.on("receive_message", handleMessage);
    socket.on("room_users", handleUsers);
    socket.on("typing", handleTyping);
    socket.on("stop_typing", handleStopTyping);

    return () => {
      socket.off("receive_message", handleMessage);
      socket.off("room_users", handleUsers);
      socket.off("typing", handleTyping);
      socket.off("stop_typing", handleStopTyping);
    };
  }, [username]);

  // AUTO SCROLL EFFECT
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chat, isTyping]);

  //  Join chat
  const joinChat = () => {
    const trimmedRoom = room.trim().toLowerCase();

    if (username.trim() && trimmedRoom) {
      // add room to sidebar if missing
      if (!rooms.includes(trimmedRoom)) {
        setRooms((prev) => [...prev, trimmedRoom]);
      }

      socketRef.current.emit("join_room", {
        room: trimmedRoom,
        username,
      });

      setRoom(trimmedRoom);
      setIsJoined(true);
    }
  };

  //  Send message
  const sendMessage = () => {
    if (message.trim()) {
      const msgData = {
        user: username,
        message,
        room,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      socketRef.current.emit("send_message", msgData);
      socketRef.current.emit("stop_typing", { room });

      setMessage("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // prevent new line
      sendMessage();
    }
  };
  const handleTypingInput = (e) => {
    setMessage(e.target.value);

    socketRef.current.emit("typing", {
      user: username,
      room,
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socketRef.current.emit("stop_typing", { room });
    }, 2000);
  };

  const switchRoom = (newRoom) => {
    if (newRoom === room) return;

    socketRef.current.emit("leave_room", room);

    socketRef.current.emit("join_room", {
      room: newRoom,
      username,
    });

    setRoom(newRoom);
  };

  //  Join screen
  if (!isJoined) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h2 className="logo">💬 Chatterbox</h2>

          <h3>Welcome! Ready to chat?</h3>
          <p className="subtitle">
            Choose a username to join the Public Lounge.
          </p>

          <input
            className="login-input"
            placeholder="Enter username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="login-input"
            placeholder="Enter room"
            onChange={(e) => setRoom(e.target.value)}
          />

          <button className="login-btn" onClick={joinChat}>
            Join the Chat →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* LEFT SIDEBAR */}
      <Sidebar
        username={username}
        room={room}
        rooms={rooms}
        users={users}
        switchRoom={switchRoom}
      />
      <ChatWindow
        room={room}
        users={users}
        messagesByRoom={messagesByRoom}
        chatBodyRef={chatBodyRef}
        username={username}
        getAvatar={getAvatar}
        getColor={getColor}
        isTyping={isTyping}
        typingUser={typingUser}
        message={message}
        handleTypingInput={handleTypingInput}
        handleKeyDown={handleKeyDown}
        sendMessage={sendMessage}
      />
      <RightSidebar room={room} users={users} />
    </div>
  );
}

export default App;
