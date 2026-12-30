import NextLink from "next/link";
import { CLIENT_PORTAL_URL } from "@/constants";
import { locationData } from "@/data/location";
import { getSiteContent, type Locale } from "@/data/siteContent";
import { localizedPath } from "@/lib/routes";
import { footer, link } from "@/styles";

export function Footer({ locale }: { locale: Locale }) {
  const { nav, footer: copy } = getSiteContent(locale);
  const address = locationData[0];

  const pageLinks = [
    { label: nav.services, href: "/services" },
    { label: nav.clinicians, href: "/#clinicians" },
    { label: nav.fees, href: "/insurance-fees" },
    { label: copy.goodFaith, href: "/insurance-fees#good-faith-estimate" },
    { label: nav.location, href: "/#location" },
    { label: nav.careers, href: "/careers" },
  ];

  return (
    <footer className={footer.root}>
      <div className={footer.inner}>
        <div className={footer.columns}>
          {address ? (
            <address className={footer.address}>
              <span className={footer.brand}>{nav.brand}</span>
              <span>
                {address.address1}
                {address.address2 ? `, ${address.address2}` : null}
              </span>
              <span>
                {address.city}, {address.state} {address.zip}
              </span>
              {address.phone ? (
                <a
                  href={`tel:${address.phone.replace(/\./g, "")}`}
                  className={link.root}
                >
                  {address.phone}
                </a>
              ) : null}
            </address>
          ) : null}
          <nav aria-label={copy.navLabel}>
            <ul className={footer.links}>
              {pageLinks.map((item) => (
                <li key={item.href}>
                  <NextLink
                    href={localizedPath(item.href, locale)}
                    className={link.root}
                  >
                    {item.label}
                  </NextLink>
                </li>
              ))}
              <li>
                <a
                  href={CLIENT_PORTAL_URL}
                  className={link.root}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {nav.clientPortal}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p>
          {copy.crisis}{" "}
          <a href="tel:988" className={link.root}>
            {copy.crisisLink}
          </a>
          .
        </p>
        <p>
          © {nav.brand}. {copy.rights}
        </p>
      </div>
    </footer>
  );
}
