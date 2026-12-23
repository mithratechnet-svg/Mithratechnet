
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Monitor,
  Cpu,
  Factory,
  GraduationCap,
  Hotel,
  Landmark,
  Hospital,
  Building2,
  ShieldCheck,
  Network,
  Wifi,
  Cloud,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve | IT & Network Solutions Hyderabad",
  description:
    "Mithra TechNet provides IT infrastructure consulting, enterprise networking, network security and connectivity solutions for IT, OEM, manufacturing, education, hotels, BFSI, hospitals, construction and government sectors.",
  keywords: [
    "IT solutions for industries Hyderabad",
    "IT infrastructure solutions for OEMs",
    "manufacturing network solutions",
    "education IT infrastructure",
    "hotel WiFi solutions",
    "BFSI network security solutions",
    "hospital network infrastructure",
    "construction IT infrastructure",
    "government network solutions",
    "enterprise networking Hyderabad",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/industries",
  },
  openGraph: {
    title: "Industries We Serve | Mithra TechNet",
    description:
      "Explore IT infrastructure, enterprise networking and network security solutions across multiple industries.",
    url: "https://mithratechnet.com/industries",
    siteName: "Mithra TechNet",
    type: "website",
    images: [
      {
        url: "https://mithratechnet.com/images/industries-enterprise-network.png",
        width: 1200,
        height: 630,
        alt: "IT infrastructure and enterprise networking solutions",
      },
    ],
  },
};

const industries = [
  {
    number: "01",
    title: "IT & Technology",
    icon: Monitor,
    description:
      "Technology organizations require scalable, secure and reliable network infrastructure to support business operations, cloud platforms and connected workplaces.",
    solutions: [
      "Enterprise LAN and WAN networking",
      "Cloud and hybrid networking",
      "Network security planning",
      "Infrastructure monitoring",
    ],
  },
  {
    number: "02",
    title: "OEMs",
    icon: Cpu,
    description:
      "Original Equipment Manufacturers need dependable IT infrastructure and connectivity to support engineering operations, production environments and business systems.",
    solutions: [
      "Enterprise network architecture",
      "Infrastructure consulting",
      "Secure connectivity",
      "Network design and planning",
    ],
  },
  {
    number: "03",
    title: "Manufacturing",
    icon: Factory,
    description:
      "Manufacturing facilities depend on reliable connectivity between offices, production areas and business systems. We help plan infrastructure around operational requirements.",
    solutions: [
      "Industrial network connectivity",
      "LAN and WAN infrastructure",
      "Wireless network planning",
      "Network monitoring",
    ],
  },
  {
    number: "04",
    title: "Education",
    icon: GraduationCap,
    description:
      "Schools, colleges and universities need dependable connectivity across classrooms, laboratories, administrative offices and campus facilities.",
    solutions: [
      "Campus network design",
      "Enterprise Wi-Fi solutions",
      "Network security planning",
      "Multi-building connectivity",
    ],
  },
  {
    number: "05",
    title: "Hotels & Hospitality",
    icon: Hotel,
    description:
      "Hotels and hospitality businesses require reliable wireless connectivity and network infrastructure for guest access, staff operations and connected business systems.",
    solutions: [
      "Guest Wi-Fi infrastructure",
      "Wireless access point planning",
      "Office network connectivity",
      "Network security",
    ],
  },
  {
    number: "06",
    title: "BFSI",
    icon: Landmark,
    description:
      "Banking, financial services and insurance organizations require carefully planned network infrastructure, secure connectivity and access management.",
    solutions: [
      "Secure network architecture",
      "VPN connectivity",
      "Network segmentation planning",
      "Multi-branch connectivity",
    ],
  },
  {
    number: "07",
    title: "Hospitals & Healthcare",
    icon: Hospital,
    description:
      "Hospitals and healthcare facilities depend on reliable IT infrastructure to support connected systems, administrative operations and wireless connectivity.",
    solutions: [
      "Hospital network infrastructure",
      "Wireless connectivity",
      "Network segmentation planning",
      "Infrastructure support",
    ],
  },
  {
    number: "08",
    title: "Construction",
    icon: Building2,
    description:
      "Construction companies and infrastructure developers need connectivity across offices, project locations and operational facilities.",
    solutions: [
      "Project site connectivity",
      "WAN and SD-WAN solutions",
      "Wireless infrastructure",
      "Network security planning",
    ],
  },
  {
    number: "09",
    title: "Government",
    icon: ShieldCheck,
    description:
      "Government departments and public-sector organizations require dependable network infrastructure, secure connectivity and structured IT planning.",
    solutions: [
      "Enterprise network architecture",
      "Secure network connectivity",
      "Infrastructure planning",
      "Network monitoring",
    ],
  },
];

const capabilities = [
  {
    icon: Network,
    title: "Enterprise Networking",
    description:
      "Network architecture, LAN, WAN, routing, switching and business connectivity.",
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    description:
      "Firewall, VPN, network segmentation and access control planning.",
  },
  {
    icon: Wifi,
    title: "Wireless Connectivity",
    description:
      "Enterprise Wi-Fi infrastructure and wireless network planning.",
  },
  {
    icon: Cloud,
    title: "Cloud Networking",
    description:
      "Cloud, hybrid and on-premises network connectivity solutions.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Industries We Serve",
  url: "https://mithratechnet.com/industries",
  description:
    "IT infrastructure consulting, networking and network security solutions across nine business sectors.",
  publisher: {
    "@type": "Organization",
    name: "Mithra TechNet",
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

      {/* Hero Section - Keep Starting Image */}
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
                {" "}Every Industry
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Supporting IT and technology companies, OEMs, manufacturers,
              educational institutions, hotels, financial organizations,
              hospitals, construction businesses and government environments
              with enterprise networking and IT infrastructure solutions.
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
              src="/images/industries-enterprise-network.png"
              alt="Enterprise networking and IT infrastructure for different industries"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Introduction - Keep Existing Image */}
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
              A corporate IT environment, manufacturing facility and
              healthcare organization may need different network approaches.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet focuses on understanding these requirements
              before planning IT infrastructure, enterprise networking,
              wireless connectivity and network security solutions.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#102B59]"
            >
              Explore Our Technology Services
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src="/images/industries-network-engineering.png"
              alt="Enterprise network engineering and infrastructure planning"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Industry Cards - Icons Instead of Images */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Business Sectors
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Industries We Serve
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore IT infrastructure and enterprise networking capabilities
              for different business and operational environments.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.number}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-900/10"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-50 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 text-[#102B59] transition-all duration-300 group-hover:border-[#F07813] group-hover:bg-[#F07813] group-hover:text-white">
                        <Icon size={32} strokeWidth={1.7} />
                      </div>

                      <span className="text-sm font-extrabold tracking-widest text-slate-300 transition-colors group-hover:text-[#F07813]">
                        {industry.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold text-[#102B59]">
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
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#F07813] transition hover:text-[#102B59]"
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
              Technology Solutions Across Industries
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-6 transition hover:border-orange-200 hover:shadow-lg"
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
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Call +91 9059120655 
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
