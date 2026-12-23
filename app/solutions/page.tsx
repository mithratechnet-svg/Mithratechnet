
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Network,
  ShieldCheck,
  Cloud,
  Server,
  Router,
  Wifi,
  Activity,
  Settings,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Layers3,
  Database,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT & Network Solutions in Hyderabad | Mithratechnet",
  description:
    "Explore Mithratechnet's IT solutions including enterprise networking, network security, SD-WAN, cloud and hybrid networking, data center infrastructure and managed IT support.",
  keywords: [
    "IT solutions Hyderabad",
    "enterprise network solutions",
    "IT infrastructure solutions",
    "network security solutions Hyderabad",
    "cloud networking solutions",
    "SD-WAN solutions",
    "data center networking",
    "managed IT solutions",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/solutions",
  },
  openGraph: {
    title: "IT & Network Solutions | Mithratechnet",
    description:
      "Explore enterprise networking, IT infrastructure, cloud networking and cybersecurity solutions from Mithratechnet.",
    url: "https://mithratechnet.com/solutions",
    siteName: "Mithratechnet",
    type: "website",
    images: [
      {
        url: "https://mithratechnet.com/images/solutions-network-infrastructure.jpg",
        width: 1200,
        height: 630,
        alt: "Enterprise network infrastructure solutions",
      },
    ],
  },
};

const solutions = [
  {
    icon: Network,
    number: "01",
    title: "Enterprise Network Solutions",
    slug: "network-consulting-architecture",
    description:
      "Design and implement reliable enterprise network environments that support business connectivity, performance and future expansion.",
    features: [
      "Enterprise network architecture",
      "LAN and WAN solutions",
      "Routing and switching",
      "Multi-location connectivity",
    ],
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Network Security Solutions",
    slug: "network-security",
    description:
      "Strengthen your network environment with security-focused architecture, access controls and infrastructure protection.",
    features: [
      "Firewall solutions",
      "VPN connectivity",
      "Network segmentation",
      "Access control planning",
    ],
  },
  {
    icon: Cloud,
    number: "03",
    title: "Cloud & Hybrid Networking",
    slug: "cloud-hybrid-networking",
    description:
      "Connect cloud platforms and on-premises infrastructure through secure and scalable networking solutions.",
    features: [
      "Cloud connectivity",
      "Hybrid network architecture",
      "Secure access",
      "Infrastructure integration",
    ],
  },
  {
    icon: Router,
    number: "04",
    title: "SD-WAN Solutions",
    slug: "sd-wan-solutions",
    description:
      "Support distributed business locations with modern WAN connectivity and centralized network management approaches.",
    features: [
      "SD-WAN architecture",
      "Branch connectivity",
      "WAN performance",
      "Network visibility",
    ],
  },
  {
    icon: Server,
    number: "05",
    title: "Data Center Solutions",
    slug: "data-center-networking",
    description:
      "Plan and support data center network infrastructure, connectivity and switching requirements.",
    features: [
      "Data center networking",
      "Network switching",
      "Infrastructure planning",
      "Connectivity architecture",
    ],
  },
  {
    icon: Wifi,
    number: "06",
    title: "Wireless & Wi-Fi Solutions",
    slug: "wireless-wifi-solutions",
    description:
      "Plan wireless infrastructure for offices, campuses and business environments requiring dependable connectivity.",
    features: [
      "Enterprise Wi-Fi",
      "Wireless network planning",
      "Access point deployment",
      "Wireless security",
    ],
  },
  {
    icon: Activity,
    number: "07",
    title: "Network Monitoring & Optimization",
    slug: "network-monitoring-optimization",
    description:
      "Improve network visibility and identify infrastructure performance issues through monitoring and optimization.",
    features: [
      "Network monitoring",
      "Performance assessment",
      "Troubleshooting",
      "Infrastructure optimization",
    ],
  },
  {
    icon: Settings,
    number: "08",
    title: "Managed IT Support",
    slug: "managed-it-network-support",
    description:
      "Support your business IT environment through technical assistance, maintenance and network troubleshooting.",
    features: [
      "IT technical support",
      "Network troubleshooting",
      "Infrastructure maintenance",
      "Ongoing assistance",
    ],
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "IT and Network Solutions",
  url: "https://mithratechnet.com/solutions",
  description:
    "IT infrastructure, enterprise networking, network security, cloud networking and managed IT solutions from Mithratechnet.",
  publisher: {
    "@type": "Organization",
    name: "Mithratechnet",
    url: "https://mithratechnet.com",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: solutions.map((solution, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: solution.title,
      url: `https://mithratechnet.com/services/${solution.slug}`,
    })),
  },
};

export default function SolutionsPage() {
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
              <span className="text-[#F07813]">Solutions</span>
            </div>

            <span className="rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-300">
              Our Technology Solutions
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              IT Infrastructure & Network
              <span className="text-[#F07813]"> Solutions</span>
              for Businesses
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Explore enterprise networking, network security, cloud
              connectivity and IT infrastructure solutions designed around
              business technology requirements.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white hover:bg-white hover:text-[#102B59]"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-6 py-4 text-sm font-bold text-white hover:bg-white hover:text-[#102B59]"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <Image
                src="/images/solutions-network-infrastructure.jpg"
                alt="Enterprise IT network infrastructure and server systems"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Business Technology
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Technology Solutions Built Around Your Business Needs
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Every business has different IT infrastructure and networking
              requirements. From office connectivity to enterprise network
              security, the right technology approach starts with
              understanding your environment.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithratechnet focuses on practical IT infrastructure solutions
              covering network architecture, implementation, cloud
              connectivity, data center networking and technical support.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#102B59]"
            >
              Learn About Mithratechnet
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src="/images/solutions-network-engineering.jpg"
              alt="Network engineering and enterprise IT infrastructure planning"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Our Solutions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Comprehensive IT & Network Solutions
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore technology solutions that address connectivity,
              security, infrastructure and network management requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <article
                  key={solution.number}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition group-hover:bg-[#102B59] group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100">
                      {solution.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold leading-7 text-[#102B59]">
                    {solution.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                    {solution.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                    {solution.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#F07813]"
                        />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/services/${solution.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#F07813] hover:text-[#102B59]"
                  >
                    Explore Solution
                    <ArrowUpRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Infrastructure Image Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src="/images/solutions-data-center.jpg"
              alt="Data center server racks and network infrastructure"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Connected Infrastructure
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Build a Secure and Scalable IT Environment
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Modern business infrastructure depends on dependable
              connectivity, security and technology integration. A well
              planned network environment can help organizations support
              their day-to-day operations and changing requirements.
            </p>

            <div className="mt-7 space-y-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Security-focused infrastructure",
                },
                {
                  icon: Layers3,
                  title: "Scalable network architecture",
                },
                {
                  icon: Database,
                  title: "Connected IT environments",
                },
                {
                  icon: Activity,
                  title: "Network visibility and performance",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-center gap-3">
                    <Icon size={20} className="text-[#F07813]" />
                    <span className="text-sm font-semibold text-slate-700">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#F5F8FC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <Building2
              size={32}
              className="mx-auto text-[#F07813]"
            />
            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Solutions for Different Business Environments
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Our technology solutions can be considered for different
              business environments based on their infrastructure needs.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              "Corporate Offices",
              "Manufacturing",
              "Banking & Finance",
              "Healthcare",
              "Education",
              "Retail",
              "Hospitality",
              "Logistics",
            ].map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#102B59]"
              >
                {industry}
              </span>
            ))}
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
            Looking for the Right IT Solution for Your Business?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100/80">
            Discuss your IT infrastructure, enterprise networking and
            network security requirements with Mithratechnet.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 text-sm font-bold text-white hover:bg-white hover:text-[#102B59]"
            >
              Request a Consultation
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white hover:bg-white hover:text-[#102B59]"
            >
              Call +91 9059120655 
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
