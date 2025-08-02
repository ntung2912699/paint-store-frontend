import { Outlet } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function AuthLayout() {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow p-4" style={{ minWidth: 400 }}>
        <Outlet />
      </div>
    </div>
  );
}
