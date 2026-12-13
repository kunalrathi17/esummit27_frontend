export interface SignInCredentials {
  userId: string;
  password: string;
}

export interface RegisterCredentials {
  userId: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResult {
  ok: boolean;
  redirectTo?: string;
  error?: string;
}
