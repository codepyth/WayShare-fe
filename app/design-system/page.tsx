import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/seo";
import { siteEnv } from "@/lib/site-config";
import { DesignSystemPage } from "@/features/design-system/ui/templates/design-system-page";

// Development only, behind login (see proxy.ts), never indexed.
export const metadata = createPageMetadata({
  path: "/design-system",
  title: "Design system",
  noIndex: true,
});

export default function Page() {
  if (siteEnv !== "development") notFound();
  return <DesignSystemPage />;
}
