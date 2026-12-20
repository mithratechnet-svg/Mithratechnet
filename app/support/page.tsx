
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Headset,
  Network,
  ShieldCheck,
  Server,
  Wifi,
  Activity,
  Settings,
  MonitorCheck,
  ClipboardCheck,
  Search,
  Wrench,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT Support & Network Maintenance in Hyderabad | Mithratechnet",
  description:
    "Get IT support, network troubleshooting, infrastructure maintenance and managed IT assistance from Mithratechnet. Explore business IT support solutions in Hyderabad.",
  keywords: [
    "IT support Hyderabad",
    "managed IT support Hyderabad",
    "network support services",
    "IT infrastructure support",
    "network troubleshooting",
    "network maintenance services",
    "business IT support",
    "enterprise network support",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/support",
  },
  openGraph: {
    title: "IT Support & Network Maintenance | Mithratechnet",
    description:
      "Explore IT infrastructure support, network troubleshooting and managed IT assistance for businesses.",
    url: "https://mithratechnet.com/support",
    siteName: "Mithratechnet",
    type: "website",
    images: [
      {
        url: "https://mithratechnet.com/images/it-support-team.jpg",
        width: 1200,
        height: 630,
        alt: "IT infrastructure and network technical support",
      },
    ],
  },
};

const supportServices = [
  {
    icon: Network,
    title: "Network Troubleshooting",
    description:
      "Identify and investigate network connectivity problems, communication issues and infrastructure-related challenges.",
    points: [
      "Network connectivity diagnosis",
      "LAN and WAN troubleshooting",
      "Routing and switching issues",
    ],
  },
  {
    icon: Server,
    title: "IT Infrastructure Support",
    description:
      "Technical assistance for business IT infrastructure and network equipment based on your environment.",
    points: [
      "Infrastructure issue assessment",
      "Server and network assistance",
      "Equipment configuration support",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Network Security Support",
    description:
      "Assistance with network security configurations and infrastructure protection requirements.",
    points: [
      "Firewall configuration assistance",
      "VPN connectivity support",
      "Access control assessment",
    ],
  },
  {
    icon: Wifi,
    title: "Wireless Network Support",
    description:
      "Troubleshoot wireless connectivity and review Wi-Fi infrastructure requirements for business environments.",
    points: [
      "Wireless connectivity issues",
      "Access point configuration",
      "Wi-Fi performance assessment",
    ],
  },
  {
    icon: Activity,
    title: "Network Monitoring & Optimization",
    description:
      "Review network performance and identify opportunities to improve infrastructure visibility and reliability.",
    points: [
      "Network performance assessment",
      "Connectivity monitoring",
      "Infrastructure optimization",
    ],
  },
  {
    icon: Settings,
    title: "Managed IT & Network Support",
    description:
      "Discuss ongoing IT and network assistance based on your business environment and agreed support requirements.",
    points: [
      "IT maintenance assistance",
      "Technical troubleshooting",
      "Network infrastructure support",
    ],
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Understand the Issue",
    description:
      "We gather information about your IT environment, reported problem and business requirements.",
  },
  {
    number: "02",
    icon: Search,
    title: "Technical Assessment",
    description:
      "We review the available information and identify possible infrastructure or network issues.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Troubleshooting & Resolution",
    description:
      "We work through the agreed troubleshooting steps to address the identified technical problem.",
  },
  {
    number: "04",
    icon: MonitorCheck,
    title: "Review & Follow-up",
    description:
      "We review the outcome and discuss any further maintenance or support requirements.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT Support and Network Maintenance",
  serviceType:
    "IT infrastructure support, network troubleshooting and managed IT assistance",
  description:
    "IT technical support, network troubleshooting, infrastructure maintenance and network support services for businesses.",
  url: "https://mithratechnet.com/support",
  provider: {
    "@type": "Organization",
    name: "Mithratechnet",
    url: "https://mithratechnet.com",
    telephone: "+91 9390627367",
    email: "info@mithratechnet.com",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
};

export default function SupportPage() {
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
              <span className="text-[#F07813]">IT Support</span>
            </div>

            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-300">
              IT & Network Support
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              IT Support & Network
              <span className="text-[#F07813]"> Maintenance</span>
              for Businesses
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Get technical assistance for business IT infrastructure,
              network troubleshooting, connectivity issues and ongoing
              infrastructure support.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                Request IT Support
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="tel:+919390627367"
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                <Headset size={18} />
                Call Our Team
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Image
              src="/images/it-support-team.jpg"
              alt="IT professional providing technical support for business network infrastructure"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Business IT Assistance
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Technical Support for Your IT Infrastructure
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              IT infrastructure plays an important role in everyday business
              operations. Network connectivity problems, hardware issues
              and configuration challenges can affect the way business
              systems communicate.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithratechnet provides IT and network support assistance
              focused on understanding technical issues and identifying
              suitable troubleshooting and maintenance approaches.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Network troubleshooting",
                "IT infrastructure assistance",
                "Network security support",
                "Wireless connectivity support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-[#F07813]"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src="/images/it-network-troubleshooting.jpg"
              alt="Network technician diagnosing enterprise network connectivity"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Our Support Services
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              IT & Network Technical Support Solutions
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore support areas covering network infrastructure,
              business connectivity, security and technical maintenance.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition group-hover:bg-[#102B59] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#102B59]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#F07813]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support Process */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Our Support Process
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              How Our IT Support Process Works
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A structured approach to understanding technical issues
              and working towards suitable solutions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => {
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

      {/* Support Benefits */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src="/images/it-support-network-maintenance.jpg"
              alt="IT engineer maintaining enterprise network infrastructure"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Infrastructure Maintenance
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Support for Reliable Business IT Operations
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Regular infrastructure reviews and appropriate technical
              maintenance can help businesses identify potential issues
              and manage their IT environments.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Review network infrastructure requirements",
                "Identify connectivity and performance issues",
                "Assess equipment and configuration needs",
                "Discuss ongoing technical support requirements",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#F07813]"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Types */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <Building2
              size={32}
              className="mx-auto text-[#F07813]"
            />

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              IT Support for Different Business Environments
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Support requirements vary based on the size, infrastructure
              and operational needs of each business.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              "Corporate Offices",
              "Manufacturing",
              "Healthcare",
              "Banking & Finance",
              "Education",
              "Retail",
              "Hospitality",
              "Logistics",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#102B59]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#0B1D38] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Need Technical Assistance?
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Discuss Your IT Support Requirements
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100/80">
            Contact Mithratechnet to discuss network troubleshooting,
            IT infrastructure maintenance and technical support
            requirements for your business.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Request IT Support
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="tel:+919390627367"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              <Headset size={18} />
              +91 9390627367
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
