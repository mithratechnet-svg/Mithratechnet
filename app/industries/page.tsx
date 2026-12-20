
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Factory,
  Landmark,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Hotel,
  Truck,
  Network,
  ShieldCheck,
  Wifi,
  Cloud,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve | IT Infrastructure Solutions Hyderabad",
  description:
    "Explore IT infrastructure, enterprise networking and network security solutions for corporate offices, manufacturing, healthcare, banking, education, retail and logistics from Mithratechnet.",
  keywords: [
    "IT solutions for industries Hyderabad",
    "enterprise networking for businesses",
    "IT infrastructure for manufacturing",
    "healthcare network solutions",
    "corporate network security",
    "IT solutions for educational institutions",
    "business network infrastructure Hyderabad",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/industries",
  },
  openGraph: {
    title: "Industries We Serve | Mithratechnet",
    description:
      "IT infrastructure and network solutions for different business industries.",
    url: "https://mithratechnet.com/industries",
    siteName: "Mithratechnet",
    type: "website",
    images: [
      {
        url: "https://mithratechnet.com/images/industries-enterprise-network.jpg",
        width: 1200,
        height: 630,
        alt: "Enterprise IT infrastructure for different industries",
      },
    ],
  },
};

const industries = [
  {
    icon: Building2,
    number: "01",
    title: "Corporate Offices",
    image: "/images/industry-corporate-office.jpg",
    alt: "Modern corporate office IT networking infrastructure",
    description:
      "Corporate offices depend on reliable connectivity, secure access and dependable IT infrastructure. We help businesses plan network environments around their office operations and technology requirements.",
    solutions: [
      "Office LAN and WAN networking",
      "Enterprise Wi-Fi solutions",
      "Network security planning",
      "IT infrastructure support",
    ],
  },
  {
    icon: Factory,
    number: "02",
    title: "Manufacturing",
    image: "/images/industry-manufacturing.jpg",
    alt: "Manufacturing facility and industrial technology environment",
    description:
      "Manufacturing environments need dependable connectivity between offices, facilities and business systems. We help plan infrastructure and network connectivity based on operational requirements.",
    solutions: [
      "Industrial network connectivity",
      "Facility network infrastructure",
      "Secure network access",
      "Network monitoring",
    ],
  },
  {
    icon: Landmark,
    number: "03",
    title: "Banking & Finance",
    image: "/images/industry-banking.jpg",
    alt: "Banking and financial business technology environment",
    description:
      "Financial environments require careful consideration of network security, connectivity and access management. We help plan infrastructure solutions around these technical requirements.",
    solutions: [
      "Secure network architecture",
      "VPN connectivity",
      "Access control planning",
      "Multi-location connectivity",
    ],
  },
  {
    icon: HeartPulse,
    number: "04",
    title: "Healthcare",
    image: "/images/industry-healthcare.jpg",
    alt: "Healthcare facility with connected IT infrastructure",
    description:
      "Healthcare facilities rely on connected systems and dependable network infrastructure. We help assess networking and wireless requirements for healthcare business environments.",
    solutions: [
      "Hospital network infrastructure",
      "Wireless connectivity",
      "Network segmentation planning",
      "IT infrastructure support",
    ],
  },
  {
    icon: GraduationCap,
    number: "05",
    title: "Education",
    image: "/images/industry-education.jpg",
    alt: "Educational campus with wireless and network infrastructure",
    description:
      "Educational institutions need scalable network connectivity for classrooms, offices, campuses and digital learning environments.",
    solutions: [
      "Campus network design",
      "Enterprise Wi-Fi",
      "Network security",
      "Multi-building connectivity",
    ],
  },
  {
    icon: ShoppingCart,
    number: "06",
    title: "Retail & E-commerce",
    image: "/images/industry-retail.jpg",
    alt: "Retail business environment with digital technology",
    description:
      "Retail businesses need reliable connectivity across stores, offices and business systems. We help plan network infrastructure for distributed operations.",
    solutions: [
      "Retail network infrastructure",
      "Branch connectivity",
      "Wireless networking",
      "Network support",
    ],
  },
  {
    icon: Hotel,
    number: "07",
    title: "Hospitality",
    image: "/images/industry-hospitality.jpg",
    alt: "Hospitality property with guest wireless networking",
    description:
      "Hotels and hospitality businesses need dependable wireless and network infrastructure for their operational and guest connectivity requirements.",
    solutions: [
      "Guest Wi-Fi infrastructure",
      "Office networking",
      "Wireless access planning",
      "Network security",
    ],
  },
  {
    icon: Truck,
    number: "08",
    title: "Logistics & Transportation",
    image: "/images/industry-logistics.jpg",
    alt: "Logistics warehouse and transportation business environment",
    description:
      "Logistics businesses often operate across warehouses, offices and multiple locations. We help plan network connectivity to support their infrastructure requirements.",
    solutions: [
      "Warehouse connectivity",
      "WAN and SD-WAN solutions",
      "Multi-location networking",
      "Infrastructure monitoring",
    ],
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Industries We Serve",
  url: "https://mithratechnet.com/industries",
  description:
    "Industry-focused IT infrastructure, networking and network security solutions from Mithratechnet.",
  publisher: {
    "@type": "Organization",
    name: "Mithratechnet",
    url: "https://mithratechnet.com",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: industries.map((industry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: industry.title,
    })),
  },
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1D38] py-20 sm:py-24 lg:py-28">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <div className="mb-6 flex items-center gap-2 text-sm text-blue-200">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#F07813]">Industries</span>
            </div>

            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-300">
              Industries We Serve
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              IT Infrastructure Solutions for
              <span className="text-[#F07813]">
                {" "}Different Industries
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              From corporate offices and manufacturing to healthcare,
              education and logistics, explore IT infrastructure and
              enterprise networking solutions designed around business
              requirements.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Discuss Your Industry Requirements
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Image
              src="/images/industries-enterprise-network.jpg"
              alt="Enterprise networking and IT infrastructure for business industries"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Industry-Focused Technology
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Understanding Different Business IT Requirements
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Every industry operates differently and has its own
              infrastructure, connectivity and security requirements.
              A corporate office, manufacturing facility and healthcare
              environment may need different network approaches.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithratechnet focuses on understanding these requirements
              before planning IT infrastructure, enterprise networking,
              wireless connectivity and network security solutions.
            </p>

            <Link
              href="/solutions"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#102B59]"
            >
              Explore Our Technology Solutions
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src="/images/industries-network-engineering.jpg"
              alt="Enterprise network engineering and infrastructure planning"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Business Sectors
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Industries We Support
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore how IT infrastructure and networking solutions can
              address the technical requirements of different business
              environments.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.number}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={industry.image}
                      alt={industry.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#102B59] shadow-lg">
                      <Icon size={24} />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-xs font-bold tracking-widest text-[#F07813]">
                      INDUSTRY {industry.number}
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-[#102B59]">
                      {industry.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {industry.description}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-5">
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Relevant IT Solutions
                      </h4>

                      <ul className="space-y-2">
                        {industry.solutions.map((solution) => (
                          <li
                            key={solution}
                            className="flex items-start gap-2 text-sm text-slate-600"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-[#F07813]"
                            />
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#F07813] hover:text-[#102B59]"
                    >
                      Discuss Your Requirements
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Our Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Technology Areas Across Industries
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Network,
                title: "Enterprise Networking",
                description:
                  "Network architecture, LAN, WAN and business connectivity.",
              },
              {
                icon: ShieldCheck,
                title: "Network Security",
                description:
                  "Firewall, VPN, network segmentation and access controls.",
              },
              {
                icon: Wifi,
                title: "Wireless Connectivity",
                description:
                  "Wireless planning and enterprise Wi-Fi infrastructure.",
              },
              {
                icon: Cloud,
                title: "Cloud Networking",
                description:
                  "Cloud and on-premises infrastructure connectivity.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-6"
                >
                  <Icon size={28} className="text-[#F07813]" />
                  <h3 className="mt-5 text-lg font-bold text-[#102B59]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B1D38] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Let's Connect
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Looking for IT Solutions for Your Industry?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100/80">
            Tell us about your business environment and technology
            requirements. Let's discuss a suitable IT infrastructure
            and networking approach.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Contact Our Team
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="tel:+919390627367"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Call +91 9390627367
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
