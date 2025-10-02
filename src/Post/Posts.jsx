import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="mb-3">Danh sách bài viết</h2>
      <ul className="list-group">
        {posts.map(p => (
          <li key={p.id} className="list-group-item">
            <Link to={`/posts/${p.id}`} className="text-decoration-none">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
