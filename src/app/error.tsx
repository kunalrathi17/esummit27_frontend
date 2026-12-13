"use client";

import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export default function ErrorBoundary({ retry }: { retry: () => void }) {
  return (
    <PageContainer>
      <h1>Something went wrong</h1>
      <Button onClick={retry}>Try again</Button>
    </PageContainer>
  );
}
