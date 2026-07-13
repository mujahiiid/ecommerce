import { getDemoUserByCredentials, sanitizeUserForSession } from "./demoUsers";
import { LoginResponse } from '../types/auth';

type Credentials = {
  email: string;
  password: string;
};


type ApiError = {
  response: {
    data: {
      message: string;
    };
  };
};

export function loginApi(
  credentials: Credentials
): Promise<LoginResponse> {
  const matchedUser = getDemoUserByCredentials(credentials);

  if (!matchedUser) {
    return Promise.reject({
      response: {
        data: {
          message:
            "Invalid email or password. Use a demo account from README.",
        },
      },
    } as ApiError);
  }

  return Promise.resolve({
    data: {
      accessToken: `demo-token-${matchedUser.id}`,
      user: sanitizeUserForSession(matchedUser),
    },
  });
}

