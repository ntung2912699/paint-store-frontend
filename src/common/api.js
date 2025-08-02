import axios from 'axios';
import { API_BASE_URL } from './constants';

export const api = async ({ url, method = 'GET', data = {}, token = null, params = {} }) => {
  try {
    const res = await axios({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      params,
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    });

    return { success: true, data: res.data };
  } catch (err) {
    return {
      success: false,
      error: err?.response?.data || { message: 'Lỗi không xác định' },
      status: err?.response?.status,
    };
  }
};
