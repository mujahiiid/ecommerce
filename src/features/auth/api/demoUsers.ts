type DemoUser = {
  id: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'admin';
};

type Credentials = {
  email: string;
  password: string;
};

type SafeUser = Omit<DemoUser, 'password'>;

const demoUsers: DemoUser[] = [
  {
    id: 1,
    email: 'demo@forme.example',
    password: 'Ahmed@12345',
    firstName: 'Ahmed',
    lastName: 'Demo',
    role: 'customer',
  },
];

export function getDemoUserByCredentials(
  credentials: Credentials
): DemoUser | undefined {
  return demoUsers.find(
    (user) =>
      user.email === credentials.email &&
      user.password === credentials.password
  );
}

export function sanitizeUserForSession(
  user: DemoUser | null
): SafeUser | null {
  if (!user) return null;

  const { password: _password, ...safeUser } = user;
  void _password;
  return safeUser;
}