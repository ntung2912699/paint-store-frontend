import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../common/api';
import { showError, showSuccess } from '../../common/message';
import { validation } from '../../common/validation';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const rules = {
      name: ['required'],
      email: ['required', 'email'],
      password: ['required', { min: 6 }],
      password_confirmation: ['required', { match: 'password' }],
    };

    const errors = validation(form, rules);
    if (Object.keys(errors).length > 0) {
      return showError(Object.values(errors)[0]);
    }

    setLoading(true);
    const res = await api({ url: '/register', method: 'POST', data: form });
    setLoading(false);

    if (res.success) {
      showSuccess('Đã gửi mã OTP xác thực');
      navigate('/auth/verify-otp', { state: { email: form.email } });
    } else {
      showError(res.message || 'Đăng ký thất bại');
    }
  };

  return (
    <>
      <h4 className="text-center mb-4">Đăng ký tài khoản</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Họ tên</label>
          <input name="name" className="form-control" value={form.name} onChange={handleChange} />
        </div>
        <div className="form-group mb-3">
          <label>Email</label>
          <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} />
        </div>
        <div className="form-group mb-3">
          <label>Mật khẩu</label>
          <input name="password" type="password" className="form-control" value={form.password} onChange={handleChange} />
        </div>
        <div className="form-group mb-4">
          <label>Nhập lại mật khẩu</label>
          <input name="password_confirmation" type="password" className="form-control" value={form.password_confirmation} onChange={handleChange} />
        </div>
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Đang xử lý...' : 'Đăng ký'}
        </button>
      </form>
    </>
  );
}
