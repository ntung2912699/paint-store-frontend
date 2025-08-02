import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light text-center">
      <h1 className="display-1 text-purple fw-bold">404</h1>
      <p className="lead">Trang không tồn tại</p>
      <Link to="/" className="btn btn-outline-purple mt-3">Về trang chủ</Link>
    </div>
  );
}
