import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-border text-info"></div>;

  return (
    <div>
      <h2 className="mb-3">Danh sách Users</h2>
      <ul className="list-group">
        {users.map(u => (
          <li key={u.id} className="list-group-item">
            <strong>{u.name}</strong> – {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
