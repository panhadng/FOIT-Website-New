import Link from "next/link";
import { FaFacebookF, FaInstagram, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Faq", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Services", href: "/terms" },
] as const;

const FOOTER_SERVICES = [
  { label: "Product Design", href: "/services/product-design" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Technology Services", href: "/services/technology" },
  { label: "Cloud Solutions", href: "/services/cloud" },
  { label: "Business of Growth", href: "/services/growth" },
] as const;

const SOCIAL = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "X", href: "#", Icon: FaXTwitter },
  { label: "Pinterest", href: "#", Icon: FaPinterest },
] as const;

export default function Footer() {
  return (
    <footer
      className="bg-[#0f172a] text-white"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo, description, Follow Us */}
          <div>
            <Link href="/" className="inline-block">
              <span className="bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                FLYONIT
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy text
              ever since the 1500s.
            </p>
            <h3 className="mt-6 text-base font-semibold">Follow Us</h3>
            <div className="mt-3 flex gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-white hover:bg-white/10"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <span className="text-blue-400" aria-hidden>
                      →
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-base font-semibold">Services</h3>
            <ul className="mt-4 space-y-2">
              {FOOTER_SERVICES.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <span className="text-blue-400" aria-hidden>
                      →
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-base font-semibold">Contact Info</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3 text-sm text-neutral-300">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/40">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </span>
                <span>PO Box 6279, Point Cook, VIC 3030</span>
              </li>
              <li className="flex gap-3 text-sm text-neutral-300">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/40">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <a
                  href="mailto:info@flyonit.com.au"
                  className="transition-colors hover:text-white"
                >
                  info@flyonit.com.au
                </a>
              </li>
              <li className="flex gap-3 text-sm text-neutral-300">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/40">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <a
                  href="tel:1300359664"
                  className="transition-colors hover:text-white"
                >
                  1300 359 664
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/20">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-neutral-300">
            Copyright © {new Date().getFullYear()}. All Rights Reserved.{" "}
            <span className="text-blue-400">FLYONIT</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
