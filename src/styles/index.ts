/**
 * Single source of truth for all UI styles.
 * Components reference these keys only; add new variants here to scale.
 */

export const typography = {
  h1: "text-3xl md:text-4xl font-semibold text-heading tracking-tight",
  h2: "text-2xl md:text-3xl font-medium text-heading tracking-tight",
  h3: "text-xl md:text-2xl font-medium text-heading",
  h4: "text-lg md:text-xl font-medium text-heading",
  text: "text-base text-body leading-relaxed",
  subtitle: "text-sm md:text-base font-normal text-body",
  button: "text-xs md:text-sm font-semibold text-heading",
  link: "text-sm md:text-base text-body hover:text-heading underline underline-offset-2 transition-colors",
} as const;

export const section = {
  outer: "w-full",
  white: "bg-section-white",
  green: "bg-section-green",
  inner:
    "mx-auto box-border w-full max-w-[72rem] px-6 py-12 md:px-8 md:py-16",
  innerGreen:
    "mx-auto box-border w-full max-w-[72rem] px-[4.5rem] py-[2.8rem] md:px-[10.5rem] md:py-[4.2rem]",
} as const;

export const button = {
  base:
    `inline-flex items-center justify-center self-start rounded-lg px-4 py-1.5 ${typography.button} uppercase tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2`,
  primary:
    "bg-section-green hover:bg-[#b7fbb5]",
  secondary:
    "bg-white hover:bg-gray-50",
} as const;

export const divider = {
  root: "my-6 border-t border-body/30",
} as const;

export const link = {
  root: "text-heading/90 hover:text-heading underline underline-offset-2 transition-colors focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2 rounded",
} as const;

export const bulletList = {
  list: "list-disc list-inside space-y-2",
  listSection:
    "list-disc list-inside space-y-2 [&_li]:text-base [&_li]:text-body [&_li]:leading-relaxed [&_li::marker]:text-heading",
} as const;

export const socialIcon = {
  link: "text-body hover:text-heading transition-colors focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2 rounded p-1",
  size: "h-6 w-6",
} as const;

export const image = {
  wrapper: "w-fit mx-auto",
  img: "max-w-full h-auto object-contain block",
} as const;

export const nav = {
  bar: "sticky top-0 z-50 w-full border-b border-body/20 bg-background",
  brand:
    "text-xl font-extralight uppercase tracking-[0.2em] text-heading no-underline",
  inner:
    "mx-auto flex h-14 max-w-[72rem] items-center justify-between px-6 md:px-8",
  links: "hidden min-[1100px]:flex min-[1100px]:items-center min-[1100px]:gap-6",
  link:
    "uppercase text-body hover:text-heading font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2 rounded no-underline",
  hamburger:
    "flex h-10 w-10 items-center justify-center rounded-lg text-body hover:bg-body/10 hover:text-heading focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2 min-[1100px]:hidden",
  mobileMenu:
    "absolute left-0 right-0 top-full border-b border-body/20 bg-background shadow-md min-[1100px]:hidden",
  mobileMenuInner: "flex flex-col px-6 py-4 gap-1",
  mobileLink:
    "block rounded-lg px-4 py-3 uppercase text-body hover:bg-body/10 hover:text-heading font-medium no-underline",
  mobileGroupLabel:
    "mt-2 border-t border-body/15 px-4 pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-body/70",
  moreButton:
    "inline-flex items-center gap-1 uppercase text-body hover:text-heading font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2 rounded",
  dropdown:
    "absolute right-0 top-full mt-3 flex min-w-[12rem] flex-col rounded-lg border border-body/20 bg-background py-2 shadow-md",
  dropdownLink:
    "block px-4 py-2 uppercase text-body hover:bg-body/10 hover:text-heading font-medium no-underline focus:outline-none focus:bg-body/10",
} as const;

export const footer = {
  root: "w-full border-t border-body/20 bg-background",
  inner:
    "mx-auto flex max-w-[72rem] flex-col gap-6 px-6 py-10 text-sm leading-relaxed text-body md:px-8",
  columns: "flex flex-col gap-6 md:flex-row md:items-start md:justify-between",
  address: "flex flex-col items-start gap-1 not-italic",
  brand: "font-semibold text-heading",
  links: "flex flex-wrap gap-x-6 gap-y-2 md:max-w-xl md:justify-end",
} as const;

export const skipLink = {
  root: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-heading focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-heading",
} as const;

export const languageSwitch = {
  link:
    "inline-flex items-center rounded-lg border border-body/25 bg-background px-3 py-1 text-xs font-bold uppercase tracking-wide text-body no-underline transition-colors hover:bg-section-green hover:text-heading focus:outline-none focus:ring-2 focus:ring-heading focus:ring-offset-2",
} as const;
