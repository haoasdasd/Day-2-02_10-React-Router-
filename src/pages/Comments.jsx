import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Comments() {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then(res => setComments(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner-border text-warning"></div>;

  return (
    <div>
      <h3 className="mb-3">Bình luận cho bài viết {id}</h3>
      <ul className="list-group">
        {comments.map(c => (
            <li key={c.id} className="list-group-item d-flex align-items-start">
            <img 
                src={`https://i.pravatar.cc/40?u=${c.email}`} 
                alt="avatar" 
                className="rounded-circle me-3"
            />
            <div>
                <strong>{c.name}</strong> <span className="text-muted">({c.email})</span>
                <p className="mb-0">{c.body}</p>
            </div>
            </li>

        ))}
      </ul>
    </div>
  );
}

export default Comments;
