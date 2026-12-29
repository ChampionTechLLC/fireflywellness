import type { Metadata } from "next";
import { CareersPageContent } from "@/components/CareersPageContent";
import { notHiringNotice } from "@/data/careers";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers | Firefly Wellness",
  // When hiring again, import lcpcListing and use lcpcListing.intro[0].
  description: notHiringNotice.metaDescription,
  path: "/careers",
  locale: "en",
});

export default function CareersPage() {
  return <CareersPageContent />;
}
