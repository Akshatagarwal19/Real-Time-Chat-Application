function MessageBubble({
  msg,
  username,
  getAvatar,
  getColor,
}) {
  return (
    <div
      className={`message
        ${msg.user === username ? "own" : ""}
        ${msg.user === "System" ? "system" : ""}`}
    >
      {msg.user !== "System" && (
        <div
          className="avatar"
          style={{ backgroundColor: getColor(msg.user) }}
        >
          {getAvatar(msg.user)}
        </div>
      )}

      <div className="message-content">
        {msg.user !== "System" && (
          <div className="username">{msg.user}</div>
        )}

        <div className="bubble">
          <span>{msg.message}</span>

          {msg.time && (
            <span className="time">{msg.time}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;