export type User = {
  id: string | number;
  firstName?: string;
  email?: string;
};

export type LoginResponse = {
  data: {
    accessToken: string;
    user: User | null;
  };
};