
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Network,
  Router,
  Cable,
  Server,
  GitBranch,
  Settings,
  Building2,
  CheckCircle2,
  Workflow,
  ShieldCheck,
  Phone,
  Mail,
} from "lucide-react";

const siteUrl = "https://www.mithratechnet.com";

export const metadata: Metadata = {
  title: "Routing and Switching Services in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet offers routing and switching consulting in Hyderabad for enterprise networks, LAN, WAN, router configuration, switching architecture and network infrastructure planning.",
  keywords: [
    "routing and switching services in Hyderabad",
    "routing and switching consulting",
    "network routing services",
    "network switching solutions",
    "enterprise routing",
    "enterprise switching",
    "router configuration services",
    "LAN WAN network solutions",
    "network infrastructure consulting Hyderabad",
    "routing protocols",
    "managed network infrastructure",
    "business network connectivity",
  ],
  alternates: {
    canonical: `${siteUrl}/services/routing-switching`,
  },
  openGraph: {
    title: "Routing and Switching Services in Hyderabad | Mithra TechNet",
    description:
      "Explore enterprise routing, switching architecture, LAN/WAN connectivity and network infrastructure consulting from Mithra TechNet.",
    url: `${siteUrl}/services/routing-switching`,
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Router,
    title: "Enterprise Routing",
    description:
      "Plan routing architecture for enterprise networks, branch connectivity and communication between different network segments.",
  },
  {
    icon: Network,
    title: "Network Switching",
    description:
      "Design switching environments that support communication between connected devices, departments and business systems.",
  },
  {
    icon: Workflow,
    title: "LAN and WAN Architecture",
    description:
      "Plan local and wide area network connectivity based on office locations, business applications and infrastructure requirements.",
  },
  {
    icon: GitBranch,
    title: "Routing Protocol Planning",
    description:
      "Evaluate routing protocol requirements and network paths to support structured communication across enterprise infrastructure.",
  },
  {
    icon: Cable,
    title: "Network Connectivity Planning",
    description:
      "Consider physical and logical network connectivity requirements for offices, server rooms and distributed business environments.",
  },
  {
    icon: Settings,
    title: "Network Configuration Review",
    description:
      "Review routing and switching configurations, network segmentation and connectivity requirements to identify improvement opportunities.",
  },
];

const process = [
  {
    number: "01",
    title: "Network Requirement Analysis",
    description:
      "Understand your business locations, connected devices, applications, existing infrastructure and network requirements.",
  },
  {
    number: "02",
    title: "Architecture Planning",
    description:
      "Plan routing, switching, LAN/WAN connectivity and network segmentation according to the required network structure.",
  },
  {
    number: "03",
    title: "Configuration Planning",
    description:
      "Define the required routing and switching configurations, connectivity policies and network design considerations.",
  },
  {
    number: "04",
    title: "Review and Optimization",
    description:
      "Review the proposed network architecture and identify opportunities to improve connectivity, scalability and manageability.",
  },
];

const faqs = [
  {
    question: "What are routing and switching services?",
    answer:
      "Routing and switching services focus on how data moves within and between networks. Routing determines paths between different networks, while switching connects devices within a local network.",
  },
  {
    question: "What is the difference between routing and switching?",
    answer:
      "Switching generally connects devices within a local network, while routing forwards traffic between different networks. Both are important parts of enterprise network infrastructure.",
  },
  {
    question: "Why do businesses need enterprise routing and switching?",
    answer:
      "Businesses use routing and switching to connect employees, offices, servers, applications and other network devices. A well-planned architecture helps support reliable communication and future network growth.",
  },
  {
    question: "What are LAN and WAN networks?",
    answer:
      "A LAN, or Local Area Network, connects devices within a limited area such as an office or building. A WAN, or Wide Area Network, connects networks across larger geographical areas, such as multiple business branches.",
  },
  {
    question: "Does Mithra TechNet provide routing and switching consulting in Hyderabad?",
    answer:
      "Mithra TechNet provides network infrastructure consulting for businesses in Hyderabad, including routing and switching architecture planning based on project requirements.",
  },
  {
    question: "How can I discuss my routing and switching requirements?",
    answer:
      "Contact Mithra TechNet through the website contact page, email info@mithratechnet.com or call +91 9059120655  to discuss your network infrastructure requirements.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Routing and Switching Services",
  serviceType: "Network Routing and Switching Consulting",
  description:
    "Routing and switching consulting for enterprise network infrastructure, LAN/WAN architecture, network connectivity and configuration planning.",
  url: `${siteUrl}/services/routing-switching`,
  provider: {
    "@type": "Organization",
    name: "Mithra TechNet",
    url: siteUrl,
    email: "info@mithratechnet.com",
    telephone: "+91 9059120655 ",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500089",
      addressCountry: "IN",
    },
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function RoutingSwitchingPage() {
  return (
    <main className="bg-white text-[#102B59]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1D38] px-6 py-20 text-white md:py-28">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-blue-200">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="transition hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-white">Routing & Switching</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
                <Network size={17} />
                Enterprise Network Infrastructure
              </div>

              <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Routing and Switching Services in{" "}
                <span className="text-orange-400">Hyderabad</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
                Build a structured and scalable network infrastructure with
                routing and switching architecture planning. Mithra TechNet
                helps businesses plan enterprise routing, network switching,
                LAN/WAN connectivity and network configuration requirements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Discuss Your Network Requirements
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="tel:+919059120655 "
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone size={18} />
                  Call Us
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/15 bg-white/5 p-8 shadow-2xl backdrop-blur">
                <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-400/10">
                  <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-blue-200/30 bg-blue-400/10">
                    <div className="absolute inset-4 rounded-full border border-blue-200/20" />
                    <Network
                      size={100}
                      strokeWidth={1.2}
                      className="text-orange-400"
                    />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/10 p-4">
                    <Router className="mb-2 text-orange-400" size={22} />
                    <p className="font-semibold">Routing</p>
                    <p className="mt-1 text-xs text-blue-200">
                      Network path planning
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4">
                    <Network className="mb-2 text-orange-400" size={22} />
                    <p className="font-semibold">Switching</p>
                    <p className="mt-1 text-xs text-blue-200">
                      Device connectivity
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Network Connectivity
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Reliable Routing and Switching Architecture for Business Networks
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Routing and switching form the foundation of modern business
              networks. They enable communication between computers, servers,
              applications, office locations and connected infrastructure.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Switching supports communication between devices within a
              network, while routing helps transfer information between
              different networks. Both must be considered when planning
              enterprise network connectivity.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet helps organizations evaluate their routing and
              switching requirements and plan network architecture aligned
              with their operational needs, infrastructure size and future
              expansion plans.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Workflow size={30} />
            </div>

            <h3 className="text-2xl font-bold">
              A Structured Approach to Network Connectivity
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Plan network communication based on how your business connects
              users, devices, applications and locations.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Understand network infrastructure requirements",
                "Plan enterprise routing architecture",
                "Evaluate switching and LAN requirements",
                "Consider WAN and branch connectivity",
                "Review scalability and network segmentation",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-green-600"
                  />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-slate-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Our Capabilities
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Routing and Switching Consulting Services
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the network infrastructure areas considered when
              planning routing, switching and business connectivity.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-[#102B59] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Routing vs Switching */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Understand the Difference
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Routing vs Switching in Network Infrastructure
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Both technologies work together to provide communication across
              business network environments.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Router size={28} />
              </div>

              <h3 className="text-2xl font-bold">Network Routing</h3>

              <p className="mt-4 leading-7 text-slate-600">
                Routing determines how data travels between different
                networks. Routers use routing information to select
                appropriate paths for network traffic.
              </p>

              <ul className="mt-5 space-y-3 text-slate-700">
                {[
                  "Communication between networks",
                  "LAN-to-WAN connectivity",
                  "Branch network communication",
                  "Routing path selection",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-green-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F07813]">
                <Network size={28} />
              </div>

              <h3 className="text-2xl font-bold">Network Switching</h3>

              <p className="mt-4 leading-7 text-slate-600">
                Switching connects devices within a local network and forwards
                data to the appropriate destination within that network.
              </p>

              <ul className="mt-5 space-y-3 text-slate-700">
                {[
                  "Communication between local devices",
                  "Office LAN connectivity",
                  "Switching architecture planning",
                  "Network segmentation considerations",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-green-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#0B1D38] px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-orange-400">
              Our Approach
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Our Routing and Switching Consulting Process
            </h2>

            <p className="mt-5 leading-7 text-blue-100">
              A practical approach to understanding your current network and
              planning the required architecture.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/15 bg-white/5 p-7"
              >
                <span className="text-4xl font-bold text-orange-400">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 leading-7 text-blue-100">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Applications */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Business Applications
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Network Connectivity for Different Business Environments
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Routing and switching architecture can support organizations
              with different infrastructure and connectivity requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Corporate Offices",
              "Enterprise Networks",
              "IT and Technology Companies",
              "Educational Institutions",
              "Healthcare Organizations",
              "Manufacturing Facilities",
              "Multi-Branch Businesses",
              "Data Center Environments",
            ].map((industry) => (
              <div
                key={industry}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-md"
              >
                <Building2 className="shrink-0 text-blue-700" size={23} />
                <span className="font-semibold">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hyderabad SEO */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
            Local Network Consulting
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Routing and Switching Consulting in Hyderabad, Telangana
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mithra TechNet supports businesses looking for routing and
            switching consulting in Hyderabad. We help organizations evaluate
            their network infrastructure and plan suitable routing, switching
            and connectivity architecture based on business requirements.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Whether you are planning a new office network, connecting multiple
            business locations or reviewing an existing enterprise network,
            our team can discuss the infrastructure requirements and help
            identify an appropriate network architecture.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Contact Mithra TechNet to discuss enterprise routing, network
            switching, LAN/WAN connectivity and network infrastructure
            planning in Hyderabad and Telangana.
          </p>
        </div>
      </section>

      {/* Related Services */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Explore More
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Related Network Infrastructure Services
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Infrastructure Consulting",
                href: "/services/infrastructure-consulting",
              },
              {
                title: "Network Consulting & Architecture",
                href: "/services/network-consulting-architecture",
              },
              {
                title: "Network Design & Implementation",
                href: "/services/network-design-implementation",
              },
              {
                title: "Network Security",
                href: "/services/network-security",
              },
              {
                title: "SD-WAN Solutions",
                href: "/services/sd-wan-solutions",
              },
              {
                title: "Data Center Networking",
                href: "/services/data-center-networking",
              },
            ].map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group flex items-center justify-between rounded-xl border border-slate-200 p-5 font-semibold transition hover:border-blue-300 hover:bg-blue-50"
              >
                {service.title}

                <ArrowRight
                  size={19}
                  className="text-[#F07813] transition group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              FAQs
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Frequently Asked Questions About Routing and Switching
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.question}

                  <span className="text-2xl text-[#F07813] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1D38] to-[#17417A] px-8 py-14 text-center text-white md:px-16 md:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
            <ShieldCheck size={32} className="text-orange-400" />
          </div>

          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Planning Your Business Network Infrastructure?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Discuss your routing, switching, LAN/WAN connectivity and
            enterprise network architecture requirements with Mithra TechNet.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-7 py-3.5 font-semibold text-white transition hover:bg-orange-600"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </Link>

            <a
              href="mailto:info@mithratechnet.com"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 font-semibold transition hover:bg-white/10"
            >
              <Mail size={18} />
              Email Us
            </a>
          </div>

          <p className="mt-7 text-sm text-blue-200">
            +91 9059120655  · info@mithratechnet.com · Hyderabad, Telangana
          </p>
        </div>
      </section>
    </main>
  );
}
