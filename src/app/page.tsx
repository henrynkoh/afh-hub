"use client";

import { useEffect, useMemo, useState } from "react";

type Listing = {
  price: string;
  beds: string;
  baths: string;
  sqft: string;
  address: string;
  cityStateZip: string;
  status: string;
  brokerage: string;
  note?: string;
};

type Service = {
  title: string;
  intro: string;
  bullets: string[];
  disclaimer: string;
};

type NavItem = {
  id: string;
  label: string;
};

const navItems: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "difference", label: "Critical Difference" },
  { id: "services", label: "Services" },
  { id: "licensed-afh", label: "Licensed AFH + CHOW" },
  { id: "afh-potential", label: "AFH-Potential Homes" },
  { id: "sold", label: "Recently Sold" },
  { id: "alerts", label: "Opportunity Alerts" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const services: Service[] = [
  {
    title: "Buyers",
    intro:
      "Support for buyers of licensed AFH, CHOW opportunities, and AFH-potential homes with a paperwork-first process.",
    bullets: [
      "NWMLS search setup + instant listing alerts (when available).",
      "Review of listing details and seller disclosures.",
      "Property comparison for layout, access, condition, and parking.",
      "Offer strategy and due-diligence timeline coordination.",
    ],
    disclaimer:
      "Important: Licensing/CHOW approval, zoning, and regulatory outcomes are authority-determined and not guaranteed.",
  },
  {
    title: "Sellers",
    intro: "Specialized positioning to reduce unqualified leads and improve transaction clarity.",
    bullets: [
      "Pricing and positioning with market comparables.",
      "Compliant listing preparation and messaging strategy.",
      "Offer/contingency negotiation and risk-focused coordination.",
      "Inspection/title/escrow timeline management through closing.",
    ],
    disclaimer:
      "Important: Real estate brokerage services only. Regulatory or business outcomes are not guaranteed.",
  },
  {
    title: "Investors",
    intro: "Real estate perspective for risk, comparables, and deal terms in AFH-related opportunities.",
    bullets: [
      "Property and location comparison support.",
      "Deal structure and negotiation strategy.",
      "Document organization and red-flag checklists.",
      "Exit-awareness for resale/rental desirability.",
    ],
    disclaimer:
      "Important: Financial, legal, and tax decisions should be made with qualified advisors.",
  },
  {
    title: "Operators + Landlords",
    intro: "Rental opportunity workflows for AFH operators and owners considering AFH tenants.",
    bullets: [
      "Rental alerts with city, budget, and feature filters.",
      "Fast showing and application process coordination.",
      "Leasing workflow support and timeline management.",
      "Attorney referral for lease language as needed.",
    ],
    disclaimer:
      "Important: Rental availability, licensing, zoning, and compliance outcomes require independent verification.",
  },
];

const licensedListings: Listing[] = [
  {
    price: "$540,000",
    beds: "4 BR",
    baths: "2 BA",
    sqft: "1,320 Sqft",
    address: "29733 4th Ave S",
    cityStateZip: "Federal Way, WA 98003",
    status: "Pending Inspection",
    brokerage: "Northwest MLS / Nexthome Prolific",
  },
  {
    price: "$1,500,000",
    beds: "6 BR",
    baths: "4 BA",
    sqft: "2,820 Sqft",
    address: "7339 NE 140th Street",
    cityStateZip: "Kirkland, WA 98034",
    status: "Active",
    brokerage: "Northwest MLS / Homesmart Real Estate Assoc",
  },
  {
    price: "$2,750,000",
    beds: "10 BR",
    baths: "5 BA",
    sqft: "7,617 Sqft",
    address: "4221 W Armour Street",
    cityStateZip: "Seattle, WA 98199",
    status: "Active",
    brokerage: "Northwest MLS / Windermere Real Estate Co.",
    note: "Virtual Tour",
  },
];

const potentialListings: Listing[] = [
  {
    price: "$850,000",
    beds: "3 BR",
    baths: "2 BA",
    sqft: "1,630 Sqft",
    address: "17545 12th Avenue NE",
    cityStateZip: "Shoreline, WA 98155",
    status: "Active",
    brokerage: "Northwest MLS / Every Door Real Estate",
    note: "Listed 3 Days Ago",
  },
  {
    price: "$615,000",
    beds: "5 BR",
    baths: "3 BA",
    sqft: "2,284 Sqft",
    address: "1703 7th Avenue SE",
    cityStateZip: "Puyallup, WA 98372",
    status: "Pending",
    brokerage: "Northwest MLS / eXp Realty",
  },
  {
    price: "$598,500",
    beds: "6 BR",
    baths: "2 BA",
    sqft: "1,568 Sqft",
    address: "3820 101st Street SW",
    cityStateZip: "Lakewood, WA 98499",
    status: "Pending",
    brokerage: "Northwest MLS / Homesmart Real Estate Assoc",
  },
];

const soldListings: Listing[] = [
  {
    price: "$1,265,000",
    beds: "6 BR",
    baths: "5 BA",
    sqft: "4,960 Sqft",
    address: "12433 SE 264th Street",
    cityStateZip: "Kent, WA 98030",
    status: "Sold",
    brokerage: "Northwest MLS / eXp Realty and Compass",
    note: "Sold on 12/22/2025",
  },
  {
    price: "$737,000",
    beds: "4 BR",
    baths: "2 BA",
    sqft: "1,320 Sqft",
    address: "Address Not Disclosed",
    cityStateZip: "Kent, WA 98030",
    status: "Sold",
    brokerage: "Northwest MLS / Homesmart Real Estate Assoc",
    note: "Sold on 12/31/2025",
  },
  {
    price: "$870,000",
    beds: "4 BR",
    baths: "2 BA",
    sqft: "1,488 Sqft",
    address: "18804 43rd Avenue W",
    cityStateZip: "Lynnwood, WA 98036",
    status: "Sold",
    brokerage: "Northwest MLS / Windermere Real Estate M2, LLC",
    note: "Sold on 10/23/2025",
  },
];

function ListingGrid({ title, intro, listings, id }: { title: string; intro: string; listings: Listing[]; id: string }) {
  return (
    <section id={id} className="modern-section">
      <h2 className="modern-title">{title}</h2>
      <p className="modern-copy">{intro}</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {listings.map((listing) => (
          <article
            key={`${listing.address}-${listing.price}`}
            className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md transition hover:-translate-y-1"
          >
            {listing.note ? (
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">{listing.note}</p>
            ) : null}
            <p className="mt-2 text-2xl font-extrabold text-slate-900">{listing.price} (USD)</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {listing.beds} | {listing.baths} | {listing.sqft}
            </p>
            <p className="mt-3 text-sm text-slate-800">{listing.address}</p>
            <p className="text-sm text-slate-700">{listing.cityStateZip}</p>
            <p className="mt-3 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              {listing.status}
            </p>
            <p className="mt-3 text-xs text-slate-600">{listing.brokerage}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("overview");

  const ids = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5, 0.75] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-fuchsia-50 to-violet-100">
      <div className="mx-auto flex w-full max-w-[1600px] gap-6 px-3 py-4 md:px-6">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-4 h-[calc(100vh-2rem)] overflow-hidden rounded-3xl border border-white/40 bg-white/60 p-4 shadow-xl backdrop-blur-xl">
            <p className="px-2 text-xs font-bold uppercase tracking-[0.25em] text-violet-600">AFH Hub</p>
            <p className="px-2 pt-2 text-xl font-extrabold text-slate-900">Landing Navigator</p>
            <nav className="mt-4 h-[calc(100%-4.5rem)] space-y-1 overflow-y-auto pr-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    activeSection === item.id
                      ? "bg-violet-600 text-white shadow-md"
                      : "text-slate-700 hover:bg-violet-100 hover:text-violet-700"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <main className="min-w-0 flex-1 space-y-6 pb-24">
          <section id="overview" className="modern-hero">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-violet-600">
              Specialized Real Estate Services for Washington&apos;s AFH Market
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
              Adult Family Homes (AFH), CHOW opportunities, rentals, and alerts in one modern hub
            </h1>
            <p className="modern-copy mt-5 max-w-4xl">
              Buying, selling, or leasing AFH-related property is not typical residential real estate. Property facts
              and paperwork matter: disclosures, permits/records, title, inspections, and timelines.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#alerts" className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700">
                Sign Up for AFH Alerts
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-violet-200 bg-white/80 px-5 py-3 text-sm font-bold text-violet-700 hover:border-violet-400"
              >
                Schedule Consultation
              </a>
            </div>
          </section>

          <section id="difference" className="modern-section">
            <h2 className="modern-title">The Critical Difference</h2>
            <p className="modern-copy">
              AFH Real Estate Specialist + Certified AFH Administrator + REALTOR guidance helps identify real-estate
              issues early (layout, access, records, disclosure gaps, inspection items). Licensing and operations are
              confirmed directly with DSHS and qualified advisors.
            </p>
          </section>

          <section id="services" className="modern-section">
            <h2 className="modern-title">How can I help you?</h2>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`rounded-2xl border border-white/50 p-5 shadow-lg backdrop-blur-xl ${
                    index % 2 === 0 ? "bg-cyan-50/80" : "bg-fuchsia-50/80"
                  }`}
                >
                  <h3 className="text-xl font-extrabold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{service.intro}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-slate-600">{service.disclaimer}</p>
                </article>
              ))}
            </div>
          </section>

          <ListingGrid
            id="licensed-afh"
            title="Licensed AFH and CHOW Business Opportunities"
            intro="MLS-listed licensed AFH and CHOW opportunities currently available."
            listings={licensedListings}
          />
          <ListingGrid
            id="afh-potential"
            title="Residential Homes With AFH-Potential Features"
            intro="Homes with features often considered by AFH operators and buyers."
            listings={potentialListings}
          />
          <ListingGrid
            id="sold"
            title="Recently Sold Licensed AFH and AFH-Potential Homes"
            intro="Sold activity shared for market education purposes."
            listings={soldListings}
          />

          <section id="alerts" className="modern-section">
            <h2 className="modern-title">Never Miss a Deal - Get AFH Alerts</h2>
            <p className="modern-copy">
              Request alerts for BUY, SELL, RENT, LEASE, or UPDATES. Include city/county and your timeline.
            </p>
            <form className="mt-5 grid gap-3 rounded-2xl border border-white/50 bg-white/75 p-5 md:grid-cols-2">
              <input className="modern-input" placeholder="Name" name="name" required />
              <input className="modern-input" placeholder="Email" name="email" type="email" required />
              <select className="modern-input" name="alertType" required defaultValue="">
                <option value="" disabled>
                  Select Alert Type
                </option>
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
                <option value="RENT">RENT</option>
                <option value="LEASE">LEASE</option>
                <option value="UPDATES">UPDATES</option>
              </select>
              <input className="modern-input" placeholder="City/County + Timeline" name="locationTimeline" required />
              <textarea
                className="modern-input min-h-28 md:col-span-2"
                placeholder="Must-have features / notes"
                name="message"
              />
              <button
                className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white hover:bg-violet-700 md:col-span-2"
                type="submit"
              >
                Submit Alert Request
              </button>
            </form>
          </section>

          <section id="faq" className="modern-section">
            <h2 className="modern-title">Frequently Asked Questions</h2>
            <div className="mt-5 space-y-2">
              {[
                {
                  q: "How do I request a showing?",
                  a: "Use the contact form and include property address plus timeline.",
                },
                {
                  q: "Can you set up NWMLS alerts?",
                  a: "Yes. Share city, budget, and must-have features.",
                },
                {
                  q: "Do you provide licensing approvals?",
                  a: "No. Licensing and regulatory outcomes are determined by authorities.",
                },
              ].map((item) => (
                <details key={item.q} className="rounded-xl border border-white/50 bg-white/70 p-4 shadow">
                  <summary className="cursor-pointer text-sm font-bold text-slate-900">{item.q}</summary>
                  <p className="mt-2 text-sm text-slate-700">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="contact" className="modern-section">
            <h2 className="modern-title">Contact</h2>
            <p className="modern-copy">Henry Oh - Buyer&apos;s Agent</p>
            <p className="mt-1 text-sm text-slate-700">REALTOR | AFH Real Estate Specialist | Certified AFH Administrator</p>
            <p className="mt-2 text-sm text-slate-700">Pellego Inc.,</p>
            <p className="text-sm text-slate-700">415-767-8875 | henrynkoh@gmail.com</p>
            <p className="mt-4 text-xs leading-6 text-slate-600">
              Professional Disclosure: Real estate brokerage services only, under RCW 18.86. Licensing, zoning, CHOW,
              and regulatory outcomes are authority-determined and not guaranteed. Listings courtesy of NWMLS and
              respective brokerages; information deemed reliable but not guaranteed.
            </p>
          </section>
        </main>
      </div>

      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-slate-700"
      >
        Open GitHub
      </a>
    </div>
  );
}
