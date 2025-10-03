import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => setPosts(res.data))
      .catch(err => setError("Không thể tải bài viết"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-border text-primary" role="status"></div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h2 className="mb-3">Danh sách bài viết</h2>
      <ul className="list-group">
        {posts.map(p => (
          <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
            <Link to={`/posts/${p.id}`} className="text-decoration-none">{p.title}</Link>
            <Link to={`/posts/${p.id}/comments`} className="btn btn-sm btn-outline-secondary">Xem comments</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
