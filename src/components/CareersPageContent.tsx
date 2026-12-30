import { Image, Section, Text } from "@/components/ui";
import { HERO_LOGO_URL } from "@/constants";
import { notHiringNotice } from "@/data/careers";
// import { CareersListing } from "@/components/CareersListing";

/**
 * To show the job listing again:
 * 1. Uncomment the CareersListing import above and <CareersListing /> below.
 * 2. Remove the not-hiring <Section> and its unused imports.
 * 3. Switch the description in src/app/(en)/careers/page.tsx.
 */
export function CareersPageContent() {
  return (
    <main className="min-h-screen pt-20 md:pt-0">
      <Section variant="white">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 text-center">
          <Text variant="h1">{notHiringNotice.pageTitle}</Text>
          <Text variant="subtitle">{notHiringNotice.message}</Text>
          <Image
            src={HERO_LOGO_URL}
            alt="Firefly Wellness logo"
            width={1101}
            height={746}
            className="mt-4 max-w-[14rem] [&_img]:max-w-full"
          />
        </div>
      </Section>

      {/* <CareersListing /> */}
    </main>
  );
}
