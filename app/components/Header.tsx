"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const SERVICES_COLUMNS = [
  {
    title: "Cybersecurity & Governance",
    image: "https://picsum.photos/seed/cybersecurity/800/600",
    subServices: [
      "Risk & Compliance",
      "Security Monitoring",
      "Cloud Security",
      "Governance Frameworks",
    ],
  },
  {
    title: "AI Adoption",
    image: "https://picsum.photos/seed/ai-adoption/800/600",
    subServices: ["AI Strategy", "AI Enablement", "AI Governance", "AI Use Cases"],
  },
  {
    title: "Managed IT Services",
    image: "https://picsum.photos/seed/managed-it/800/600",
    subServices: [
      "Helpdesk",
      "Device Management",
      "Network Operations",
      "Infrastructure Monitoring",
    ],
  },
  {
    title: "Digital Transformation",
    image: "https://picsum.photos/seed/digital-transform/800/600",
    subServices: [
      "Cloud Migration",
      "Modern Workplace",
      "Automation",
      "Application Modernization",
    ],
  },
] as const;

type SidebarTab = "services" | "search" | "contact" | "locations";

const SIDEBAR_TABS: { id: SidebarTab; label: string; icon: "services" | "search" | "contact" | "locations" }[] = [
  { id: "services", label: "Services", icon: "services" },
  { id: "search", label: "Search", icon: "search" },
  { id: "contact", label: "Contact", icon: "contact" },
  { id: "locations", label: "Locations", icon: "locations" },
];

function LeftSidebarPanel({
  isOpen,
  onClose,
  selectedTab,
  onSelectTab,
}: {
  isOpen: boolean;
  onClose: () => void;
  selectedTab: SidebarTab;
  onSelectTab: (tab: SidebarTab) => void;
}) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  function scrollToAndClose(id: string) {
    onClose();
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex bg-white"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      {/* Left sidebar — options */}
      <aside
        className="flex w-[72px] flex-col border-r border-neutral-200 bg-neutral-50"
        aria-label="Menu options"
      >
        <button
          type="button"
          onClick={onClose}
          className="flex h-14 w-full items-center justify-center border-b border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          aria-label="Close menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {SIDEBAR_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`flex flex-col items-center gap-1 py-4 text-[10px] transition-colors ${
              selectedTab === tab.id
                ? "bg-neutral-200 text-neutral-900"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800"
            }`}
            aria-pressed={selectedTab === tab.id}
            aria-label={tab.label}
          >
            {tab.icon === "services" && (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            )}
            {tab.icon === "search" && (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
            {tab.icon === "contact" && (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            )}
            {tab.icon === "locations" && (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            )}
            <span>{tab.label}</span>
          </button>
        ))}
      </aside>

      {/* Right content area */}
      <div className="flex flex-1 flex-col overflow-auto">
        {selectedTab === "services" && (
          <div className="flex w-full flex-1">
            <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES_COLUMNS.map((col, colIndex) => (
                <div
                  key={colIndex}
                  className={`group relative min-h-[280px] ${colIndex === 0 ? "" : "border-l border-neutral-200"}`}
                >
                  <div className="absolute inset-0">
                    <Image
                      src={col.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-neutral-900/60" />
                  </div>
                  <div className="relative flex min-h-[280px] flex-col justify-between p-5 text-white">
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                      {col.title}
                    </h3>
                    <ul className="mt-3 space-y-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {col.subServices.map((sub, subIndex) => (
                        <li key={subIndex} className="text-sm text-neutral-200">
                          {sub}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedTab === "search" && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
            <label htmlFor="sidebar-search" className="sr-only">
              Search
            </label>
            <input
              id="sidebar-search"
              type="search"
              placeholder="Search..."
              className="w-full max-w-md rounded border border-neutral-300 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
              autoFocus
            />
          </div>
        )}

        {selectedTab === "contact" && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
            <p className="mb-4 text-center text-neutral-600">
              Get in touch with our team.
            </p>
            <button
              type="button"
              onClick={() => scrollToAndClose("contact")}
              className="rounded bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Go to Contact
            </button>
          </div>
        )}

        {selectedTab === "locations" && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
            <p className="mb-4 text-center text-neutral-600">
              We operate across AU, US, AE and IN.
            </p>
            <button
              type="button"
              onClick={() => scrollToAndClose("markets")}
              className="rounded bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              View Markets
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<SidebarTab>("services");

  return (
    <>
      <header
        className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/80"
        role="banner"
      >
        <div className="relative flex h-14 items-center justify-center px-4 sm:h-16 sm:px-6">
          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            className="absolute left-4 flex h-10 w-10 items-center justify-center rounded text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 sm:left-6"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
            aria-expanded={sidebarOpen}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl"
          >
            Flyonit
          </Link>
        </div>
      </header>

      <LeftSidebarPanel
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        selectedTab={selectedTab}
        onSelectTab={setSelectedTab}
      />
    </>
  );
}
