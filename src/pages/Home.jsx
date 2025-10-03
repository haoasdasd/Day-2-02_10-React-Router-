import { Link } from "react-router-dom";

function Home() {
  return (
  <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
    <div className="container-fluid py-5 text-center">
      <h1 className="display-5 fw-bold">Chào mừng đến với React Demo 🚀</h1>
      <p className="col-md-8 fs-5 mx-auto">
        Ứng dụng minh họa React Router, Axios và Bootstrap.
      </p>
      <Link to="/posts" className="btn btn-primary btn-lg m-2">📄 Xem Posts</Link>
      <Link to="/users" className="btn btn-success btn-lg m-2">👥 Xem Users</Link>
    </div>
  </div>

  );
}

export default Home;
