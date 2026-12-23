
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Server,
  Network,
  ShieldCheck,
  Router,
  Wifi,
  Database,
  Monitor,
  Cable,
  PackageCheck,
  ClipboardCheck,
  Truck,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Settings,
  Search,
  Cpu,
  HardDrive,
  Laptop,
  Layers3,
  ShoppingCart,
  BadgeCheck,
  Warehouse,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT & Network Equipment Procurement in Hyderabad | Mithra TechNet",
  description:
    "Explore IT and network equipment procurement assistance from Mithra TechNet in Hyderabad. Identify enterprise switches, routers, servers, firewalls, wireless equipment and IT infrastructure hardware for your business.",
  keywords: [
    "IT hardware procurement Hyderabad",
    "network equipment procurement",
    "enterprise networking equipment",
    "IT infrastructure procurement",
    "server procurement Hyderabad",
    "network switch procurement",
    "firewall procurement",
    "IT equipment sourcing",
    "enterprise IT hardware",
    "business networking equipment",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/procurement",
  },
  openGraph: {
    title: "IT & Network Equipment Procurement | Mithra TechNet",
    description:
      "IT infrastructure and enterprise network equipment procurement assistance for businesses in Hyderabad.",
    url: "https://mithratechnet.com/procurement",
    siteName: "Mithra TechNet",
    type: "website",
    images: [
      {
        url: "https://mithratechnet.com/images/procurement-network-equipment.jpg",
        width: 1200,
        height: 630,
        alt: "Enterprise IT and network equipment procurement",
      },
    ],
  },
};

const equipment = [
  {
    icon: Network,
    title: "Network Switches",
    description:
      "Explore enterprise switching equipment for LAN infrastructure, office connectivity and network expansion.",
    items: [
      "Managed switches",
      "Layer 2 and Layer 3 switches",
      "PoE switches",
    ],
  },
  {
    icon: Router,
    title: "Routers & Connectivity",
    description:
      "Identify suitable routing and WAN connectivity equipment for business network environments.",
    items: [
      "Enterprise routers",
      "WAN connectivity devices",
      "Branch networking",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Network Security Hardware",
    description:
      "Explore security appliances for business network protection and secure connectivity.",
    items: [
      "Firewall appliances",
      "VPN gateways",
      "Network security devices",
    ],
  },
  {
    icon: Server,
    title: "Servers & Infrastructure",
    description:
      "Plan server and infrastructure hardware requirements for business IT environments.",
    items: [
      "Rack servers",
      "Tower servers",
      "Server infrastructure",
    ],
  },
  {
    icon: Wifi,
    title: "Wireless Equipment",
    description:
      "Find wireless networking equipment for offices, campuses and enterprise environments.",
    items: [
      "Wireless access points",
      "Wi-Fi controllers",
      "Wireless accessories",
    ],
  },
  {
    icon: Database,
    title: "Storage & Data Center",
    description:
      "Explore infrastructure equipment requirements for storage and data center environments.",
    items: [
      "Storage systems",
      "Rack infrastructure",
      "Data center accessories",
    ],
  },
  {
    icon: Monitor,
    title: "IT End-User Devices",
    description:
      "Plan business computing and end-user hardware requirements for workplace environments.",
    items: [
      "Business desktops",
      "Business laptops",
      "Monitors and peripherals",
    ],
  },
  {
    icon: Cable,
    title: "Networking Accessories",
    description:
      "Identify networking accessories and connectivity components required for IT deployments.",
    items: [
      "Network cables",
      "Patch panels",
      "Rack accessories",
    ],
  },
];

const procurementSteps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Requirement Assessment",
    description:
      "Understand your business environment, equipment requirements and technical specifications.",
  },
  {
    number: "02",
    icon: PackageCheck,
    title: "Product Identification",
    description:
      "Identify equipment options based on compatibility, functionality and infrastructure requirements.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Quotation & Evaluation",
    description:
      "Review available product specifications, commercial quotations and procurement requirements.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Procurement Coordination",
    description:
      "Coordinate the procurement process and delivery arrangements according to the agreed scope.",
  },
];

const procurementBenefits = [
  {
    icon: Settings,
    title: "Technical Compatibility",
    description:
      "Evaluate equipment specifications against existing network and infrastructure requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Security Requirements",
    description:
      "Consider network protection, access requirements and infrastructure security when selecting equipment.",
  },
  {
    icon: Layers3,
    title: "Future Scalability",
    description:
      "Consider expansion, additional users and growing infrastructure requirements.",
  },
  {
    icon: BadgeCheck,
    title: "Product Evaluation",
    description:
      "Review product specifications, available options and commercial requirements before procurement.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT & Network Equipment Procurement",
  serviceType:
    "IT and network infrastructure equipment procurement assistance",
  description:
    "Procurement assistance for enterprise networking, IT infrastructure, servers, security appliances and wireless equipment.",
  url: "https://mithratechnet.com/procurement",
  provider: {
    "@type": "Organization",
    name: "Mithra TechNet",
    url: "https://mithratechnet.com",
    telephone: "+91 9059120655 ",
    email: "info@mithratechnet.com",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
};

export default function ProcurementPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO - ONLY IMAGE ON THIS PAGE */}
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
              <span className="text-[#F07813]">Procurement</span>
            </div>

            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-300">
              IT & Network Procurement
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              IT & Network Equipment
              <span className="text-[#F07813]"> Procurement</span>
              for Businesses
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Identify suitable IT hardware and enterprise networking
              equipment for your business infrastructure requirements,
              from network switches and routers to servers and security
              appliances.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                Request Procurement Assistance
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="tel:+919059120655 "
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                Contact Our Team
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-blue-100/80">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                Hardware Selection
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                Technical Evaluation
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                Procurement Support
              </span>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
            <Image
              src="/images/procurement-enterprise-infrastructure.png"
              alt="Enterprise network switches, routers and IT infrastructure equipment"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTRODUCTION - ICON DESIGN */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Equipment & Infrastructure
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Find the Right IT Equipment for Your Business
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Choosing the right IT and networking equipment is important
              for building a dependable technology environment. Equipment
              selection should consider compatibility, technical
              specifications, infrastructure requirements and future
              expansion.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet provides IT and network procurement assistance
              to help businesses identify suitable equipment options
              according to their requirements.
            </p>

            <Link
              href="/solutions"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#102B59]"
            >
              Explore Our IT Solutions
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Server size={32} className="text-[#F07813]" />
              <h3 className="mt-5 font-bold text-[#102B59]">
                Enterprise Hardware
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Servers and infrastructure equipment.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Network size={32} className="text-[#F07813]" />
              <h3 className="mt-5 font-bold text-[#102B59]">
                Network Systems
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Switching, routing and connectivity.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <ShieldCheck size={32} className="text-[#F07813]" />
              <h3 className="mt-5 font-bold text-[#102B59]">
                Security Devices
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Firewall and network security hardware.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Database size={32} className="text-[#F07813]" />
              <h3 className="mt-5 font-bold text-[#102B59]">
                Storage Systems
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Storage and data center infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EQUIPMENT CATEGORIES */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Equipment Categories
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              IT & Network Equipment We Can Help You Identify
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore different equipment categories for business
              networking, IT infrastructure and technology deployments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition group-hover:bg-[#102B59] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#102B59]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                    {item.items.map((product) => (
                      <li
                        key={product}
                        className="flex items-start gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#F07813]"
                        />
                        {product}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCUREMENT PROCESS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              How It Works
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Our IT Procurement Approach
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A requirement-focused approach to identifying and coordinating
              IT and network equipment procurement.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {procurementSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B59] text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#102B59]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCUREMENT CONSIDERATIONS - ICONS INSTEAD OF IMAGE */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
                Procurement Considerations
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
                Equipment Selection That Fits Your Infrastructure
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                The right equipment selection starts with understanding
                your existing infrastructure, technical requirements and
                future business needs.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#102B59]"
              >
                Discuss Your Equipment Requirements
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {procurementBenefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-orange-300 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F07813]">
                    <benefit.icon size={25} />
                  </div>

                  <h3 className="font-bold text-[#102B59]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS ENVIRONMENTS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <Building2 size={34} className="mx-auto text-[#F07813]" />

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Procurement Support for Business Environments
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              IT and networking equipment requirements can vary across
              different business environments and operational needs.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                title: "Corporate Offices",
                description: "Workplace networking and business IT hardware.",
              },
              {
                icon: Warehouse,
                title: "Manufacturing",
                description: "Industrial connectivity and IT infrastructure.",
              },
              {
                icon: Cpu,
                title: "Healthcare",
                description: "Network and computing infrastructure requirements.",
              },
              {
                icon: Database,
                title: "Banking & Finance",
                description: "Connectivity and security equipment requirements.",
              },
              {
                icon: Monitor,
                title: "Education",
                description: "Campus networking and computing equipment.",
              },
              {
                icon: ShoppingCart,
                title: "Retail",
                description: "Business systems and workplace connectivity.",
              },
              {
                icon: Laptop,
                title: "Hospitality",
                description: "Guest connectivity and business IT systems.",
              },
              {
                icon: HardDrive,
                title: "Logistics",
                description: "IT hardware and network infrastructure planning.",
              },
            ].map((industry) => (
              <div
                key={industry.title}
                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#102B59]">
                  <industry.icon size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#102B59]">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B1D38] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Let's Discuss Your Requirements
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Looking for IT or Network Equipment?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100/80">
            Share your equipment requirements with Mithra TechNet.
            Let's discuss suitable IT infrastructure and network
            equipment options for your business.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Request Procurement Assistance
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Call +91 9059120655 
            </a>
          </div>

          <a
            href="mailto:info@mithratechnet.com"
            className="mt-7 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-orange-400"
          >
            <ArrowRight size={16} />
            info@mithratechnet.com
          </a>
        </div>
      </section>
    </main>
  );
}
