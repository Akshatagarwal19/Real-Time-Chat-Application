function Sidebar({
  username,
  room,
  rooms,
  users,
  switchRoom,
}) {
  return (
    <div className="sidebar-left">
      <div className="brand">💬 Chatterbox</div>

      <div className="user-info">
        You: {username}
      </div>

      {/* Rooms */}
      <div className="section">
        <h4>Chat Rooms</h4>

        {rooms.map((r) => (
          <div
            key={r}
            className={`room-item ${
              r === room ? "active-room" : ""
            }`}
            onClick={() => switchRoom(r)}
          >
            # {r}
          </div>
        ))}
      </div>

      {/* Users */}
      <div className="section">
        <h4>Online Users</h4>

        {users.map((u) => (
          <p key={u.id}>{u.username}</p>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;