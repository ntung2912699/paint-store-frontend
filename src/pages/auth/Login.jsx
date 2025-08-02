import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../common/api';
import { showSuccess, showError } from '../../common/message';
import { validation } from '../../common/validation';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate frontend
    const rules = {
      email: ['required', 'email'],
      password: ['required'],
    };
    const errors = validation(form, rules);
    if (Object.keys(errors).length > 0) {
      return showError(Object.values(errors)[0]);
    }

    setLoading(true);
    const res = await api({
      url: '/login',
      method: 'POST',
      data: form,
    });
    setLoading(false);

    // Xử lý response từ API login
    if (res.data?.status === 'success' && res.data?.access_token) {
      localStorage.setItem('token', res.data?.access_token);
      localStorage.setItem('user', JSON.stringify(res.data?.user));
      showSuccess(res.data?.message || 'Đăng nhập thành công');
      navigate('/');
    } else {
      showError(res.data?.message || 'Sai tài khoản hoặc mật khẩu');
    }
  };

  return (
    <>
      <h4 className="text-center mb-4">Đăng nhập</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Email</label>
          <input
            name="email"
            type="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            placeholder="Nhập email"
          />
        </div>
        <div className="form-group mb-4">
          <label>Mật khẩu</label>
          <input
            name="password"
            type="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
          />
        </div>
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>
    </>
  );
}
