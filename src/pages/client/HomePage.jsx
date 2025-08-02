import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { showError } from '../../common/message';
import { getToken } from '../../common/storage';
import { getUser } from '../../common/storage';

export default function HomePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const token = getToken();
  const userData = getUser();

  useEffect(() => {
    if (!token || !userData) {
      showError('Bạn cần đăng nhập để vào trang này');
      navigate('/auth/login');
    } else {
      setUser(userData);
    }
  }, []);

  return (
    <div className="container mt-5">
      <div className="card shadow rounded">
        <div className="card-body text-center">
          <h3 className="mb-3">Chào mừng bạn đến với trang chủ!</h3>
          {user && (
            <>
              <p><strong>Họ tên:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Vai trò:</strong> {user.roles}</p>
            </>
          )}
          <button
            className="btn btn-danger mt-3"
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              navigate('/auth/login');
            }}
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </div>
  );
}
