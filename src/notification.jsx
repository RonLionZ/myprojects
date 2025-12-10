// Notification.jsx
function Notification(props) {
  return (
    <div>
      <h2>Dashboard</h2>
      {props.unread > 0 && <p>You have {props.unread} new messages.</p>}
    </div>
  );
}

export default Notification;
