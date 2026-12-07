export type TestUser = {
  username: string;
  password: string;
};

const sharedPassword = 'secret_sauce';

export const testUsers = [
  { username: 'standard_user', password: sharedPassword },
  { username: 'problem_user', password: sharedPassword },
  { username: 'performance_glitch_user', password: sharedPassword },
  { username: 'error_user', password: sharedPassword },
  { username: 'visual_user', password: sharedPassword },
] satisfies readonly TestUser[];

export const standardUser = testUsers[0];
