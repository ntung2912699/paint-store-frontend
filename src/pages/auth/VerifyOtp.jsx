import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../common/api';
import { showError, showSuccess } from '../../common/message';
import { validation } from '../../common/validation';

export default function VerifyOTP() {
  const { state } = useLocation();
  const email = state?.email || '';
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validation({ email, otp }, {
      email: ['required', 'email'],
      otp: ['required', { length: 6 }],
    });

    if (Object.keys(errors).length > 0) {
      return showError(Object.values(errors)[0]);
    }

    setLoading(true);
    const res = await api({ url: '/verify-otp', method: 'POST', data: { email, otp } });
    setLoading(false);

    if (res.success) {
      showSuccess('Xác thực thành công, mời bạn đăng nhập!');
      navigate('/auth/login');
    } else {
      showError(res.message || 'OTP không hợp lệ');
    }
  };

  return (
    <>
      <h4 className="text-center mb-4">Xác thực OTP</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Email</label>
          <input className="form-control" value={email} disabled />
        </div>
        <div className="form-group mb-4">
          <label>Mã OTP</label>
          <input className="form-control" value={otp} onChange={e => setOtp(e.target.value)} />
        </div>
        <button className="btn btn-success w-100" disabled={loading}>
          {loading ? 'Đang xác thực...' : 'Xác thực'}
        </button>
      </form>
    </>
  );
}
