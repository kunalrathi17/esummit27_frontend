import type {
  AuthResult,
  RegisterCredentials,
  SignInCredentials,
} from "@/features/auth/types/auth";

/**
 * Placeholder sign-in handler until the backend authentication endpoint is ready.
 */
export async function signInWithCredentials(
  credentials: SignInCredentials,
): Promise<AuthResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  if (!credentials.userId.trim() || !credentials.password) {
    return { ok: false, error: "User Id and password are required." };
  }

  return {
    ok: false,
    error: "Authentication service is not connected yet. Please try again once the backend is available.",
  };
}

/**
 * Placeholder registration handler until the backend authentication endpoint is ready.
 */
export async function registerWithCredentials(
  credentials: RegisterCredentials,
): Promise<AuthResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  if (!credentials.userId.trim() || !credentials.password || !credentials.confirmPassword) {
    return { ok: false, error: "All fields are required." };
  }

  if (credentials.password !== credentials.confirmPassword) {
    return { ok: false, error: "Passwords do not match." };
  }

  return {
    ok: false,
    error: "Registration service is not connected yet. Please try again once the backend is available.",
  };
}

/**
 * Placeholder Google OAuth handler for sign-in and registration.
 */
export async function continueWithGoogle(
  mode: "sign-in" | "register",
): Promise<AuthResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const action = mode === "sign-in" ? "Sign-in" : "Register";
  return {
    ok: false,
    error: `Google ${action} is not connected to a backend endpoint yet.`,
  };
}

/**
 * Validates that a post-auth redirect target is a safe relative path.
 */
export function getSafeRedirectPath(target?: string): string {
  if (!target || !target.startsWith("/") || target.startsWith("//")) {
    return "/";
  }
  return target;
}
