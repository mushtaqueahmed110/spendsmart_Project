export const STORAGE_KEYS = {
  USERS: 'spendsmart_users',
  CURRENT_USER: 'spendsmart_current_user',
  TRANSACTIONS: 'spendsmart_transactions',
  SETTINGS: 'spendsmart_settings',
};

export const INCOME_CATEGORIES = [
  'Salary',
  'Freelancing',
  'Business',
  'Investment',
  'Other',
];

export const EXPENSE_CATEGORIES = [
  'Food',
  'Shopping',
  'Transport',
  'Education',
  'Bills',
  'Entertainment',
  'Healthcare',
  'Other',
];

export const ALL_CATEGORIES = Array.from(
  new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])
);

export const CURRENCIES = [
  { code: 'PKR', label: 'PKR (Rs.)', symbol: 'PKR' },
  { code: 'USD', label: 'USD ($)', symbol: 'USD' },
  { code: 'EUR', label: 'EUR (€)', symbol: 'EUR' },
  { code: 'GBP', label: 'GBP (£)', symbol: 'GBP' },
];

export const DEFAULT_SETTINGS = {
  currency: 'PKR',
};
