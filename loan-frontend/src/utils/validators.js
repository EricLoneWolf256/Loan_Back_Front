export const validators = {
  email: (value) => {
    if (!value) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? '' : 'Invalid email format';
  },

  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    return '';
  },

  loanAmount: (value) => {
    if (!value) return 'Amount is required';
    const amount = parseFloat(value);
    if (isNaN(amount) || amount <= 0) return 'Amount must be a positive number';
    if (amount > 1000000) return 'Amount cannot exceed $1,000,000';
    return '';
  },

  loanTerm: (value) => {
    if (!value) return 'Term is required';
    const term = parseInt(value);
    if (isNaN(term) || term < 1) return 'Term must be at least 1 month';
    if (term > 360) return 'Term cannot exceed 360 months (30 years)';
    return '';
  },
};

export const getFieldError = (field, value) => {
  return validators[field]?.(value) || '';
};
