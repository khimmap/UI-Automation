export type UserRole = 'candidate' | 'coach' | 'admin';

export interface ValidCredential {
  role: UserRole;
  email: string;
  password: string;
  expectedPath: string;
  expectedText: string;
}

export interface InvalidCredential {
  caseName: string;
  email: string;
  password: string;
  expectedErrorText: string;
}

export const VALID_CREDENTIALS: ValidCredential[] = [
  {
    role: 'candidate',
    email: 'alice@example.com',
    password: '123',
    expectedPath: '/candidate',
    expectedText: 'Welcome, Alice',
  },
  {
    role: 'coach',
    email: 'bob@example.com',
    password: '123',
    expectedPath: '/dashboard',
    expectedText: 'Coach Dashboard',
  },
  {
    role: 'coach',
    email: 'sarah.lee@example.com',
    password: '123',
    expectedPath: '/dashboard',
    expectedText: 'Coach Dashboard',
  },
  {
    role: 'admin',
    email: 'admin@example.com',
    password: '123',
    expectedPath: '/admin/dashboard',
    expectedText: 'MENU',
  },
];

export const INVALID_CREDENTIALS: InvalidCredential[] = [
  {
    caseName: 'wrong password',
    email: 'alice@example.com',
    password: 'wrong-password',
    expectedErrorText: 'Invalid email or password',
  },
  {
    caseName: 'unknown email',
    email: 'unknown@example.com',
    password: '123',
    expectedErrorText: 'Invalid email or password',
  },
  {
    caseName: 'invalid email format',
    email: 'alice',
    password: '123',
    expectedErrorText: 'Invalid email or password',
  },
];

export const VALIDATION_MESSAGES = {
  emailRequired: 'Email is required',
  passwordRequired: 'Password is required',
};
