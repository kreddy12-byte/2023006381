import { useEffect, useState } from "react";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrcmVkZHkxMkBnaXRhbS5pbiIsImV4cCI6MTc4MDgxMzE3NSwiaWF0IjoxNzgwODEyMjc1LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYTY1YTM0ZWMtNDk4ZC00MWJkLWJkOTAtMTdhMWQxZjcwY2QwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3MgbmlraGlsIHJlZGR5Iiwic3ViIjoiMTY4NjgxNzctMjY3NS00NzJiLWEzMmEtMWUxNTgyNTZkODliIn0sImVtYWlsIjoia3JlZGR5MTJAZ2l0YW0uaW4iLCJuYW1lIjoia3MgbmlraGlsIHJlZGR5Iiwicm9sbE5vIjoiMjAyMzAwNjM4MSIsImFjY2Vzc0NvZGUiOiJ3Z0t0Z1oiLCJjbGllbnRJRCI6IjE2ODY4MTc3LTI2NzUtNDcyYi1hMzJhLTFlMTU4MjU2ZDg5YiIsImNsaWVudFNlY3JldCI6IkZja3NhYmNjVXR6a01lQVMifQ.rlsC5xd8J7OBwfMBw9wwDUH3wkkeW3TmJLQCztUpeqo";

  useEffect(() => {
    fetch("http://4.224.186.213/evaluation-service/notifications", {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setNotifications(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notification Center</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        notifications.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.type}</h3>
            <p>{item.message}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;