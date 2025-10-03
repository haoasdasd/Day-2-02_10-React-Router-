import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Posts from "./pages/Post/Posts";
import PostDetail from "./pages/Post/PostDetail/";
import Users from "./pages/Users";
import Comments from "./pages/Comments";
import NotFound from "./NotFound";

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
  <div className="container-fluid">
    <Link to="/" className="navbar-brand fw-bold">
      MyDemoApp
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/posts" className="nav-link">Posts</Link>
        </li>
        <li className="nav-item">
          <Link to="/users" className="nav-link">Users</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>


      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/posts/:id/comments" element={<Comments />} />
          <Route path="/users" element={<Users />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
