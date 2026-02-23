import Image from "next/image";
import Link from "next/link";
import { FaShieldAlt, FaBrain, FaServer, FaCloud } from "react-icons/fa";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import CoreServicesSection from "./components/CoreServicesSection";
import type { ServiceItem } from "./components/CoreServicesSection";
import PartnersLogos from "./components/PartnersLogos";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

const SHOW_INSIGHTS = true;

const CORE_SERVICES: readonly ServiceItem[] = [
  {
    title: "Cybersecurity & Governance",
    benefit: "Protect your assets and meet compliance with confidence.",
    href: "/services/cybersecurity",
    icon: <FaShieldAlt className="h-5 w-5" />,
    subServices: [
      "Risk & Compliance",
      "Security Monitoring",
      "Cloud Security",
      "Governance Frameworks",
    ],
  },
  {
    title: "AI Adoption",
    benefit: "Deploy AI responsibly with strategy and governance.",
    href: "/services/ai-adoption",
    icon: <FaBrain className="h-5 w-5" />,
    subServices: [
      "AI Strategy",
      "AI Enablement",
      "AI Governance",
      "AI Use Cases",
    ],
  },
  {
    title: "Managed IT Services",
    benefit: "Reliable helpdesk, devices, and infrastructure support.",
    href: "/services/managed-it",
    icon: <FaServer className="h-5 w-5" />,
    subServices: [
      "Helpdesk",
      "Device Management",
      "Network Operations",
      "Infrastructure Monitoring",
    ],
  },
  {
    title: "Digital Transformation",
    benefit: "Cloud, modern workplace, and application modernization.",
    href: "/services/digital-transformation",
    icon: <FaCloud className="h-5 w-5" />,
    subServices: [
      "Cloud Migration",
      "Modern Workplace",
      "Automation",
      "Application Modernization",
    ],
  },
];

// Country map outline icons (local SVGs; replace with amCharts or other sources if desired)
const REGIONS = [
  {
    code: "AU",
    label: "Australia",
    href: "/au",
    description:
      "Cybersecurity, managed IT and digital transformation with local compliance.",
    mapIconUrl: "https://www.amcharts.com/lib/3/maps/svg/australiaLow.svg",
  },
  {
    code: "US",
    label: "United States",
    href: "/us",
    description:
      "AI adoption, cloud migration and security-first managed services.",
    mapIconUrl: "https://www.amcharts.com/lib/3/maps/svg/usaLow.svg",
  },
  {
    code: "AE",
    label: "UAE",
    href: "/ae",
    description:
      "Governance, modern workplace and scalable infrastructure across the region.",
    mapIconUrl:
      "https://www.amcharts.com/lib/3/maps/svg/unitedArabEmiratesLow.svg",
  },
  {
    code: "IN",
    label: "India",
    href: "/in",
    description:
      "Helpdesk, device management and AI enablement and governance.",
    mapIconUrl: "https://www.amcharts.com/lib/3/maps/svg/indiaLow.svg",
  },
] as const;

const INSIGHTS_CARDS = [
  {
    tag: "News",
    title: "Building resilience in 2025",
    date: "Feb 15, 2025",
    href: "/insights/resilience-2025",
    image: "https://picsum.photos/seed/resilience2025/800/450",
  },
  {
    tag: "Article",
    title: "AI governance best practices",
    date: "Feb 10, 2025",
    href: "/insights/ai-governance",
    image: "https://picsum.photos/seed/aigovernance/800/450",
  },
  {
    tag: "Case Study",
    title: "Cloud migration for enterprise",
    date: "Feb 5, 2025",
    href: "/insights/cloud-migration",
    image: "https://picsum.photos/seed/cloudmigration/800/450",
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Header />

      <main>
        {/* 1. Hero carousel */}
        <HeroCarousel />

        {/* 2. Core Services — 2 col: title+text left, services right with + expand */}
        <CoreServicesSection
          title="Core Services"
          intro="We help organisations secure their IT, adopt AI responsibly, run reliable managed services, and transform for the cloud and modern workplace. Choose a service below to see how we can support you."
          services={CORE_SERVICES}
        />

        {/* 3. Partners — logos */}
        <section
          id="partners"
          className="border-b border-neutral-200 py-16 md:py-24"
          aria-labelledby="partners-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2
              id="partners-heading"
              className="text-xl font-semibold text-neutral-900"
            >
              Strategic Partners
            </h2>
            <PartnersLogos />
          </div>
        </section>

        {/* 4. Why Flyonit + Markets — 2 col Why (text left, image right), then Markets */}
        <section
          id="markets"
          className="border-b border-neutral-200 py-16 md:py-24"
          aria-labelledby="why-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2
                  id="why-heading"
                  className="text-2xl font-semibold text-neutral-900"
                >
                  Why Flyonit
                </h2>
                <p className="mt-4 text-neutral-600">
                  We are security-first by design: every solution we deliver is
                  built with risk and compliance in mind. Our multi-region
                  delivery capability means you get consistent, high-quality
                  service whether you operate in Australia, the United States,
                  the UAE, or India. We focus on proactive managed services so
                  issues are caught before they impact your business, and we
                  support practical AI adoption with clear governance so you can
                  scale confidently.
                </p>
                <ul className="mt-6 space-y-2" role="list">
                  <li className="flex items-center gap-3 text-neutral-700">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                      aria-hidden
                    />
                    Security-first by design
                  </li>
                  <li className="flex items-center gap-3 text-neutral-700">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                      aria-hidden
                    />
                    Multi-region delivery capability
                  </li>
                  <li className="flex items-center gap-3 text-neutral-700">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                      aria-hidden
                    />
                    Proactive managed services
                  </li>
                  <li className="flex items-center gap-3 text-neutral-700">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                      aria-hidden
                    />
                    Practical AI adoption with governance
                  </li>
                </ul>
              </div>
              <div className="relative aspect-video w-full overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                <Image
                  src="https://picsum.photos/seed/why-flyonit/800/600"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <h3 className="mt-12 text-lg font-semibold text-neutral-900">
              Markets
            </h3>
            <p className="mt-2 w-full text-neutral-600">
              Flyonit operates across four key regions—Australia (AU), the
              United States (US), the UAE (AE), and India (IN)—so we can support
              your teams locally with the same standards and expertise
              everywhere.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {REGIONS.map((r) => (
                <Link
                  key={r.code}
                  href={r.href}
                  className="flex flex-col rounded border border-neutral-200 p-6 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="block text-2xl font-semibold text-neutral-900">
                        {r.code}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-neutral-600">
                        {r.label}
                      </span>
                    </div>
                    <span
                      className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded bg-neutral-100"
                      aria-hidden
                    >
                      <Image
                        src={r.mapIconUrl}
                        alt=""
                        width={56}
                        height={56}
                        className="object-contain p-1"
                      />
                    </span>
                  </div>
                  <p className="mt-4 w-full text-sm text-neutral-600">
                    {r.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Insights — image on top of each card */}
        {SHOW_INSIGHTS && (
          <section
            id="insights"
            className="border-b border-neutral-200 py-16 md:py-24"
            aria-labelledby="insights-heading"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2
                id="insights-heading"
                className="text-xl font-semibold text-neutral-900"
              >
                Insights
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {INSIGHTS_CARDS.map((card) => (
                  <article
                    key={card.href}
                    className="overflow-hidden rounded border border-neutral-200 bg-white"
                  >
                    <div className="relative aspect-video w-full bg-neutral-100">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                        {card.tag}
                      </span>
                      <h3 className="mt-2 font-semibold text-neutral-900">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600">
                        {card.date}
                      </p>
                      <Link
                        href={card.href}
                        className="mt-3 inline-block text-sm font-medium text-neutral-900 underline underline-offset-2 hover:no-underline"
                      >
                        Read more
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. Contact — 2 col: text left, form right */}
        <section
          id="contact"
          className="border-b border-neutral-200 py-16 md:py-24"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2
                  id="contact-heading"
                  className="text-2xl font-semibold text-neutral-900"
                >
                  Contact Us
                </h2>
                <p className="mt-4 max-w-lg text-neutral-600">
                  Get in touch with our team to discuss your needs. Whether you
                  are looking for cybersecurity, AI adoption, managed IT, or
                  digital transformation support across AU, US, AE, or IN, we
                  are here to help.
                </p>
              </div>
              <div className="w-full lg:ml-auto">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Footer */}
        <Footer />
      </main>
    </div>
  );
}
