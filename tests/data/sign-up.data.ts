export interface ValidSignUpUser {
  fullName: string;
  email: string;
  password: string;
  expectedSuccessText: string;
}

export interface InvalidSignUpCase {
  caseName: string;
  fullName: string;
  email: string;
  password: string;
  expectedErrorText: string;
}

export const VALID_SIGN_UP_USER: ValidSignUpUser = {
  fullName: 'Demo Candidate',
  email: `demo-${Date.now()}@example.com`,
  password: '12345678',
  expectedSuccessText: 'Registration successful',
};

export const DUPLICATE_SIGN_UP_USER: ValidSignUpUser = {
  fullName: 'Demo Candidate',
  email: 'demo-1777190576069@example.com',
  password: '12345678',
  expectedSuccessText: 'Registration successful',
};

export const INVALID_SIGN_UP_CASES: InvalidSignUpCase[] = [
  {
    caseName: 'empty form',
    fullName: '',
    email: '',
    password: '',
    expectedErrorText: 'Full name is required',
  },
  {
    caseName: 'invalid email format',
    fullName: 'Demo Candidate',
    email: 'demo',
    password: '12345678',
    expectedErrorText: 'Invalid email format',
  },
  {
    caseName: 'short password',
    fullName: 'Demo Candidate',
    email: 'demo-short@example.com',
    password: '123',
    expectedErrorText: 'Password must be at least 8 characters',
  },
  {
    caseName: 'duplicate email',
    fullName: 'Demo Candidate',
    email: 'demo-1777190576069@example.com',
    password: '12345678',
    expectedErrorText: 'Email already exists',
  },
];
