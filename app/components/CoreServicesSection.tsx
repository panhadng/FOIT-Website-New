"use client";

import { useState } from "react";
import Link from "next/link";

export type ServiceItem = {
  title: string;
  benefit: string;
  href: string;
  subServices: readonly string[];
  icon?: React.ReactNode;
};

export default function CoreServicesSection({
  title,
  intro,
  services,
}: {
  title: string;
  intro: string;
  services: readonly ServiceItem[];
}) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section
      className="border-b border-neutral-200 py-16 md:py-24"
      aria-labelledby="core-services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="core-services-heading" className="text-2xl font-semibold text-neutral-900">
              {title}
            </h2>
            <p className="mt-4 max-w-lg text-neutral-600">{intro}</p>
          </div>
          <div>
            {services.map((s, index) => (
              <div
                key={s.title}
                className={index > 0 ? "border-t border-neutral-200" : ""}
              >
                <div className="flex items-start justify-between gap-4 py-4">
                  <div className="flex min-w-0 flex-1 gap-3">
                    {s.icon && (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center text-neutral-600">
                        {s.icon}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-semibold text-neutral-900">{s.title}</h3>
                      <p className="mt-1 text-sm text-neutral-600">{s.benefit}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-900"
                    aria-expanded={expandedIndex === index}
                    aria-controls={`subservices-${index}`}
                    id={`service-toggle-${index}`}
                    aria-label={
                      expandedIndex === index
                        ? "Collapse subservices"
                        : "Expand subservices"
                    }
                  >
                    <svg
                      className={`h-4 w-4 transition-transform ${
                        expandedIndex === index ? "rotate-45" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                </div>
                <div
                  id={`subservices-${index}`}
                  role="region"
                  aria-labelledby={`service-toggle-${index}`}
                  className={`overflow-hidden transition-all duration-200 ${
                    expandedIndex === index ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <ul className="pb-3 pl-[52px] pt-0">
                    {s.subServices.map((sub) => (
                      <li key={sub} className="py-1.5 text-sm text-neutral-600">
                        {sub}
                      </li>
                    ))}
                  </ul>
                  <div className="pb-4 pl-[52px]">
                    <Link
                      href={s.href}
                      className="text-sm font-medium text-neutral-900 underline underline-offset-2 hover:no-underline"
                    >
                      Explore
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
