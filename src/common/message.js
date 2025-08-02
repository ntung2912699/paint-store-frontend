// common/message.js

import Swal from 'sweetalert2';

// Thông báo thành công
export const showSuccess = (message = 'Thành công!') => {
  Swal.fire({
    icon: 'success',
    title: 'Thành công',
    text: message,
    timer: 2000,
    showConfirmButton: false,
  });
};

// Thông báo lỗi
export const showError = (message = 'Đã có lỗi xảy ra.') => {
  Swal.fire({
    icon: 'error',
    title: 'Lỗi',
    text: message,
  });
};

// Thông báo cảnh báo
export const showWarning = (message = 'Cảnh báo!') => {
  Swal.fire({
    icon: 'warning',
    title: 'Cảnh báo',
    text: message,
  });
};

// Hiển thị confirm (hàm async)
export const showConfirm = async (message = 'Bạn chắc chắn muốn thực hiện?') => {
  const result = await Swal.fire({
    icon: 'question',
    title: 'Xác nhận',
    text: message,
    showCancelButton: true,
    confirmButtonText: 'Đồng ý',
    cancelButtonText: 'Huỷ',
  });

  return result.isConfirmed;
};
