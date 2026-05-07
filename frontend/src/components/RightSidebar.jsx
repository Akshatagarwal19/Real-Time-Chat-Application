function RightSidebar({ room, users }) {
  return (
    <div className="sidebar-right">
      <h4>Room Details</h4>

      <p>#{room}</p>

      <h4>Members</h4>

      {users.map((u) => (
        <p key={u.id}>{u.username}</p>
      ))}
    </div>
  );
}

export default RightSidebar;