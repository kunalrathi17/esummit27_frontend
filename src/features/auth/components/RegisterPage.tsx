import Link from "next/link";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div
      className="flex min-h-dvh w-full items-center justify-center bg-neutral-950 bg-cover bg-center bg-no-repeat px-4 py-12"
      style={{ backgroundImage: "url('/images/signin/bg.png')" }}
    >
      <section
        aria-labelledby="register-heading"
        className="w-full max-w-md rounded-3xl border border-white/20 bg-neutral-900/45 px-7 py-10 text-center shadow-2xl backdrop-blur-md sm:px-10 sm:py-12"
      >
        <h1
          id="register-heading"
          className="mb-8 text-4xl font-extrabold tracking-wide text-[#C66A3D] sm:text-5xl"
        >
          REGISTER
        </h1>

        <RegisterForm />

        <div className="mt-8 space-y-1 text-base">
          <p className="text-white">Already have an account?</p>
          <p>
            <Link
              href="/sign-in"
              className="font-semibold text-[#F2B138] no-underline hover:underline underline-offset-4"
            >
              Sign-in
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
