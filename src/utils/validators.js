export const validateEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!email) return 'Email is required';
  if (!emailRegex.test(email)) return 'Enter a valid professional email address';
  return '';
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phone) return 'Phone number is required';
  if (!phoneRegex.test(phone)) return 'Enter a valid 10-digit mobile number';
  return '';
};

export const validatePincode = (pincode) => {
  const pinRegex = /^\d{6}$/;
  if (!pincode) return 'Pincode is required';
  if (!pinRegex.test(pincode)) return 'Enter a valid 6-digit postal code';
  return '';
};

export const validateUpi = (upi) => {
  const upiRegex = /^[\w.-]+@[\w.-]+$/;
  if (!upi) return 'UPI ID is required';
  if (!upiRegex.test(upi)) return 'Enter a valid UPI ID (e.g., username@bank)';
  return '';
};

export const validateRequired = (value, fieldName = 'Field') => {
  if (value === null || value === undefined || String(value).trim() === '') {
    return `${fieldName} cannot be left empty`;
  }
  return '';
};
