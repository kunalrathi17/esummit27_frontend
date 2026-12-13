import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <PageContainer>
      <h1>Page not found</h1>
      <Link href="/">Return home</Link>
    </PageContainer>
  );
}
