// common/validate.js

export const isEmail = (email) => {
  const re = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return re.test(email);
};

export const isPhoneNumber = (phone) => {
  const re = /^(0|\+84)[0-9]{9}$/;
  return re.test(phone);
};

export const isEmpty = (value) => {
  return !value || value.trim() === '';
};

export const validation = (fields) => {
  // fields: { fieldName: { value: '', required: true, type: 'email' } }
  const errors = {};

  for (const [key, rules] of Object.entries(fields)) {
    const value = rules.value;

    if (rules.required && isEmpty(value)) {
      errors[key] = 'Trường này bắt buộc.';
      continue;
    }

    if (rules.type === 'email' && !isEmail(value)) {
      errors[key] = 'Email không hợp lệ.';
    }

    if (rules.type === 'phone' && !isPhoneNumber(value)) {
      errors[key] = 'Số điện thoại không hợp lệ.';
    }

    if (rules.minLength && value.length < rules.minLength) {
      errors[key] = `Tối thiểu ${rules.minLength} ký tự.`;
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      errors[key] = `Tối đa ${rules.maxLength} ký tự.`;
    }
  }

  return errors;
};
