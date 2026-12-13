import SignInPage from "@/features/auth/components/SignInPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Sign in", "Sign in to E-Summit.", "/sign-in");

export default async function Page({ searchParams }: PageProps<"/sign-in">) {
  const { callbackUrl } = await searchParams;
  const resolvedCallbackUrl = typeof callbackUrl === "string" ? callbackUrl : undefined;

  return <SignInPage callbackUrl={resolvedCallbackUrl} />;
}
