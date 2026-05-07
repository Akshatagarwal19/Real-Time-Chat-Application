import MessageBubble from "./MessageBubble";

function ChatWindow({
  room,
  users,
  messagesByRoom,
  chatBodyRef,
  username,
  getAvatar,
  getColor,
  isTyping,
  typingUser,
  message,
  handleTypingInput,
  handleKeyDown,
  sendMessage,
}) {
  return (
    <div className="chat-center">
      {/* Header */}
      <div className="chat-header">
        #{room}
        <span>{users.length} members online</span>
      </div>

      {/* Messages */}
      <div className="chat-body" ref={chatBodyRef}>
        {(messagesByRoom[room] || []).map((msg, i) => (
          <MessageBubble
            key={i}
            msg={msg}
            username={username}
            getAvatar={getAvatar}
            getColor={getColor}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="chat-footer">
        {isTyping && (
          <p className="typing">
            {typingUser} is typing...
          </p>
        )}

        <div className="input-box">
          <textarea
            value={message}
            onChange={handleTypingInput}
            onKeyDown={handleKeyDown}
            placeholder="Type message..."
            rows={1}
          />

          <button onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;