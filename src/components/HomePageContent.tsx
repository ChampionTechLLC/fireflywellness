"use client";

import NextLink from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Section,
  Text,
  Button,
  Divider,
  BulletList,
  Image,
  TherapistCard,
  LinkedText,
  InsuranceLogos,
  ServiceListItem,
} from "@/components/ui";
import { useLanguage } from "@/components/LanguageProvider";
import { HERO_LOGO_URL, SCHEDULE_URL } from "@/constants";
import { therapists } from "@/data/therapists";
import { testingToolsIcon } from "@/data/serviceIcons";
import { locationData } from "@/data/location";
import { socialLinks } from "@/data/social";
import { link, socialIcon } from "@/styles";

export function HomePageContent() {
  const { content, localize } = useLanguage();
  const home = content.home;
  const [isScheduleCompact, setIsScheduleCompact] = useState(false);
  const scheduleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleScroll() {
      setIsScheduleCompact(true);

      if (scheduleTimerRef.current) {
        clearTimeout(scheduleTimerRef.current);
      }

      scheduleTimerRef.current = setTimeout(() => {
        setIsScheduleCompact(false);
      }, 2000);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (scheduleTimerRef.current) {
        clearTimeout(scheduleTimerRef.current);
      }
    };
  }, []);

  return (
    <main className="min-h-screen pt-20 md:pt-0">
      <div
        className={`fixed top-28 z-40 transition-all duration-300 ease-out md:hidden ${
          isScheduleCompact
            ? "left-6 translate-x-0"
            : "left-1/2 -translate-x-1/2"
        }`}
      >
        <Button
          href={SCHEDULE_URL}
          variant="primary"
          className={`shadow-lg transition-all duration-300 ease-out ${
            isScheduleCompact
              ? "h-11 w-11 !rounded-full !p-0 border border-heading/35"
              : "whitespace-nowrap"
          }`}
        >
          {isScheduleCompact ? (
            <>
              <span className="sr-only">{home.mobileSchedule}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              >
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <path d="M3 10h18" />
                <rect x="3" y="4" width="18" height="18" rx="2" />
              </svg>
            </>
          ) : (
            home.mobileSchedule
          )}
        </Button>
      </div>
      <Image
        src={HERO_LOGO_URL}
        alt={home.heroLogoAlt}
        width={1101}
        height={746}
        className="p-[1.65rem] max-w-[80%] md:max-w-[48%] [&_img]:max-w-full"
      />
      <Section variant="green">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-start gap-4 text-left">
          <Text variant="h1" className="w-full text-center">
            {home.intro.title}
          </Text>
          <Text variant="subtitle" className="-mt-[10px] w-full text-center">
            {home.intro.subtitle}
          </Text>
          {home.intro.paragraphs.map((paragraph, index) => (
            <Text
              key={paragraph}
              variant="text"
              className={index === 0 ? "mt-2 w-full" : "w-full"}
            >
              {paragraph}
            </Text>
          ))}
          <Text variant="text" className="w-full text-center pt-2">
            <a
              href={SCHEDULE_URL}
              className={link.root}
              target="_blank"
              rel="noopener noreferrer"
            >
              {home.intro.scheduleLink}
            </a>
          </Text>
        </div>
      </Section>
      <Section variant="white">
        <div className="mx-auto flex max-w-2xl flex-col gap-8 text-left">
          <Text variant="h2" className="text-center">
            {home.servicesOverview.title}
          </Text>
          {home.servicesOverview.items.map((item) => (
            <ServiceListItem key={item.href} {...item} />
          ))}
          <ServiceListItem
            title={home.servicesOverview.supportingNoteTitle}
            blurb={
              <LinkedText>{home.servicesOverview.supportingNote}</LinkedText>
            }
            icon={testingToolsIcon}
          />
          <div className="flex justify-center">
            <Button href={localize("/services")} variant="primary">
              {home.servicesOverview.viewAllCta}
            </Button>
          </div>
        </div>
      </Section>

      <Section variant="green">
        <div className="mx-auto flex max-w-2xl flex-col gap-8 text-left">
          <Text variant="h2" className="text-center">
            {home.whyFirefly.title}
          </Text>
          <Text variant="text">{home.whyFirefly.intro}</Text>
          <BulletList items={home.whyFirefly.items} />
          <Text variant="text">{home.whyFirefly.closing}</Text>
          <NextLink
            href={localize("/#clinicians")}
            className={`${link.root} self-start`}
          >
            {home.whyFirefly.cliniciansLink}
          </NextLink>
          {/* Uncomment when hiring again (see also CareersPageContent):
          <Text variant="text">
            {home.hiringTeaser.text}{" "}
            <NextLink href={home.hiringTeaser.href} className={link.root}>
              {home.hiringTeaser.linkLabel}
            </NextLink>
          </Text>
          */}
        </div>
      </Section>

      <Section variant="white">
        <div
          id="clinicians"
          className="mx-auto flex max-w-[72rem] scroll-mt-24 flex-col gap-8"
        >
          <Text variant="h2" className="text-center">
            {home.clinicians.title}
          </Text>
          <div className="flex flex-wrap justify-center gap-10">
            {therapists.map((therapist) => {
              const therapistContent = home.clinicians.profiles[therapist.id];

              if (!therapistContent) return null;

              return (
                <TherapistCard
                  key={therapist.id}
                  therapist={therapist}
                  content={therapistContent}
                  labels={home.clinicians}
                />
              );
            })}
          </div>
        </div>
      </Section>

      <Section variant="green">
        <div className="mx-auto flex max-w-2xl flex-col gap-8">
          <Text variant="h2" className="text-center">
            {home.insurance.title}
          </Text>
          <InsuranceLogos />
          <Divider />
          <Text variant="text" className="text-center">
            {home.insurance.cashPay}
          </Text>
          <NextLink
            href={localize("/insurance-fees")}
            className={`${link.root} self-center`}
          >
            {home.insurance.feesLink}
          </NextLink>
        </div>
      </Section>

      <Section variant="white">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
          <Text variant="h2" className="text-center">
            {home.contact.title}
          </Text>
          <Text variant="subtitle" className="text-center">
            {home.contact.subtitle}
          </Text>
          <div className="flex w-full flex-wrap justify-center gap-x-14 gap-y-16 text-center md:gap-x-16 md:gap-y-20 md:text-left">
            {therapists.map((therapist) => (
              <div
                key={therapist.id}
                className="flex w-full min-w-0 basis-full flex-col items-center gap-2 md:basis-auto md:w-auto md:items-start"
              >
                <Text variant="h4" as="h3">
                  {therapist.name}, {therapist.credentials}
                </Text>
                <Text variant="text">
                  <a href={`mailto:${therapist.email}`} className={link.root}>
                    {therapist.email}
                  </a>
                </Text>
                <Text variant="text">
                  <a
                    href={`tel:${therapist.phone.replace(/\./g, "")}`}
                    className={link.root}
                  >
                    {therapist.phone}
                  </a>
                </Text>
                <Button
                  href={therapist.scheduleUrl ?? "#"}
                  variant="primary"
                  className="mt-1 w-full md:w-auto md:self-start"
                >
                  {home.contact.scheduleWith(therapist.name.split(" ")[0])}
                </Button>
              </div>
            ))}
          </div>
          <div className="w-full">
            <Divider />
          </div>
          {locationData.length > 0 && (
            <div
              id="location"
              className="flex w-full scroll-mt-24 flex-col items-center gap-6 text-center"
            >
              <div className="flex w-full flex-col items-center gap-2">
                <Text variant="h4" as="h3">{home.contact.address}</Text>
                {locationData.map((address, i) => (
                  <address key={i} className="not-italic">
                    <Text variant="text" className="text-center">
                      {address.address1}
                    </Text>
                    {address.address2 && (
                      <Text variant="text" className="text-center">
                        {address.address2}
                      </Text>
                    )}
                    <Text variant="text" className="text-center">
                      {address.city}, {address.state} {address.zip}
                    </Text>
                    {address.phone && (
                      <Text variant="text" className="text-center">
                        <a href={`tel:${address.phone.replace(/\./g, "")}`} className={link.root}>
                          {home.contact.phone}: {address.phone}
                        </a>
                      </Text>
                    )}
                    {address.fax && (
                      <Text variant="text" className="text-center">
                        {home.contact.fax}: {address.fax}
                      </Text>
                    )}
                  </address>
                ))}
              </div>
              <div className="flex w-full max-w-md flex-col items-center gap-2">
                <Text variant="h4" as="h3">{home.contact.hoursLabel}</Text>
                <Text variant="text" className="text-center">
                  {home.contact.hours}
                </Text>
              </div>
            </div>
          )}
        </div>
      </Section>

      {locationData[0]?.mapEmbedUrl && (
        <Section variant="white">
          <div className="-mt-10 flex flex-col gap-10 md:-mt-16">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <iframe
                title={home.contact.mapTitle}
                src={locationData[0].mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col items-center gap-6">
              <Text variant="h4" as="h3" className="lowercase">
                {home.contact.follow}
              </Text>
              <div className="flex flex-wrap justify-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    className={socialIcon.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={link.icon}
                      alt=""
                      className={socialIcon.size}
                      width={24}
                      height={24}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Section>
      )}
    </main>
  );
}
