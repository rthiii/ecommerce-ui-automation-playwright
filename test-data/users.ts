export const users = {
  standard: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.STANDARD_PASSWORD || 'secret_sauce'
  },
  invalid: { username: 'invalid_user', password: 'invalid_password' }
};

export const customer = {
  firstName: 'Aarthi',
  lastName: 'QA',
  postalCode: '560001'
};