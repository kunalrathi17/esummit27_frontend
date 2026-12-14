import Link from "next/link";
import { SignInForm } from "@/features/auth/components/SignInForm";

interface SignInPageProps {
  callbackUrl?: string;
}

export default function SignInPage({ callbackUrl }: SignInPageProps) {
  return (
    <div
      className="flex min-h-dvh w-full items-center justify-center bg-neutral-950 bg-cover bg-center bg-no-repeat px-4 py-12"
      style={{ backgroundImage: "url('/images/signin/bg.png')" }}
    >
      <section
        aria-labelledby="sign-in-heading"
        className="w-full max-w-md rounded-3xl border border-white/20 bg-neutral-900/20 px-7 py-10 text-center shadow-2xl backdrop-blur-sm sm:px-10 sm:py-12"
      >
        <h1
          id="sign-in-heading"
          className="mb-8 text-4xl font-extrabold tracking-wide text-[#C66A3D] sm:text-5xl"
        >
          SIGN IN
        </h1>

        <SignInForm callbackUrl={callbackUrl} />

        <div className="mt-8 space-y-1 text-base">
          <p className="text-white">New user?</p>
          <p>
            <Link
              href="/register"
              className="font-semibold text-[#F2B138] no-underline hover:underline underline-offset-4"
            >
              Register
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
