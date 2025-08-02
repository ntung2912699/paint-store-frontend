
export const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  USER: 'user_info',
};

export const DEFAULT_MESSAGES = {
  NETWORK_ERROR: 'Không thể kết nối tới máy chủ. Vui lòng thử lại sau.',
  UNAUTHORIZED: 'Bạn chưa đăng nhập hoặc phiên làm việc đã hết hạn.',
  FORBIDDEN: 'Bạn không có quyền truy cập chức năng này.',
  NOT_FOUND: 'Không tìm thấy tài nguyên.',
  SERVER_ERROR: 'Lỗi máy chủ. Vui lòng thử lại sau.',
  UNKNOWN_ERROR: 'Đã xảy ra lỗi. Vui lòng thử lại.',
};

export const HTTP_STATUS = {
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};
