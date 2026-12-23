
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
  Building2,
  Clock,
  Laptop,
  Database,
  Gauge,
  Router,
  LockKeyhole,
  HardDrive,
  Cable,
  LifeBuoy,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT Support & Network Maintenance in Hyderabad | Mithra TechNet",
  description:
    "Get IT support, network troubleshooting, infrastructure maintenance and managed IT assistance from Mithra TechNet in Hyderabad. Explore business IT and network support services.",
  keywords: [
    "IT support Hyderabad",
    "managed IT support Hyderabad",
    "network support services",
    "IT infrastructure support",
    "network troubleshooting",
    "network maintenance services",
    "business IT support",
    "enterprise network support",
    "IT maintenance Hyderabad",
    "network technical support Hyderabad",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/support",
  },
  openGraph: {
    title: "IT Support & Network Maintenance | Mithra TechNet",
    description:
      "Explore IT infrastructure support, network troubleshooting and managed IT assistance for businesses in Hyderabad.",
    url: "https://mithratechnet.com/support",
    siteName: "Mithra TechNet",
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
    number: "01",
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
    number: "02",
    title: "IT Infrastructure Support",
    description:
      "Technical assistance for business IT infrastructure and network equipment based on your existing environment.",
    points: [
      "Infrastructure issue assessment",
      "Server and network assistance",
      "Equipment configuration support",
    ],
  },
  {
    icon: ShieldCheck,
    number: "03",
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
    number: "04",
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
    number: "05",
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
    number: "06",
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

const supportAreas = [
  {
    icon: Network,
    title: "Network Infrastructure",
    description:
      "Connectivity, routing, switching and network configuration assistance.",
  },
  {
    icon: Server,
    title: "Server Infrastructure",
    description:
      "Server connectivity, hardware-related issues and infrastructure assistance.",
  },
  {
    icon: ShieldCheck,
    title: "Security Infrastructure",
    description:
      "Firewall, VPN, access control and network security configuration support.",
  },
  {
    icon: Wifi,
    title: "Wireless Connectivity",
    description:
      "Wireless access points, Wi-Fi connectivity and coverage assessment.",
  },
];

const maintenanceActivities = [
  {
    icon: Activity,
    title: "Performance Reviews",
    description:
      "Review network performance and identify connectivity or infrastructure bottlenecks.",
  },
  {
    icon: LockKeyhole,
    title: "Security Configuration Reviews",
    description:
      "Review network access, security settings and infrastructure protection requirements.",
  },
  {
    icon: Gauge,
    title: "Infrastructure Optimization",
    description:
      "Identify configuration and capacity improvements based on operational requirements.",
  },
  {
    icon: ClipboardCheck,
    title: "Maintenance Planning",
    description:
      "Discuss maintenance activities and support requirements for business IT environments.",
  },
];

const faqs = [
  {
    question: "What IT support services does Mithra TechNet provide?",
    answer:
      "Mithra TechNet provides IT infrastructure assistance, network troubleshooting, network security support, wireless connectivity support, network performance assessment and managed IT support discussions.",
  },
  {
    question: "Does Mithra TechNet provide IT support in Hyderabad?",
    answer:
      "Yes. Mithra TechNet is based in Hyderabad and offers IT infrastructure and network support assistance for businesses. Contact the team to discuss your location and technical requirements.",
  },
  {
    question: "Can you troubleshoot network connectivity problems?",
    answer:
      "Network troubleshooting can cover LAN and WAN connectivity, routing and switching issues, wireless connectivity, configuration problems and infrastructure-related communication issues.",
  },
  {
    question: "Do you provide network maintenance assistance?",
    answer:
      "Support requirements can include infrastructure reviews, network performance assessment, configuration reviews, maintenance planning and technical troubleshooting. The scope can be discussed based on your environment.",
  },
  {
    question: "Can you help with firewall and VPN issues?",
    answer:
      "Yes. Network security support can include reviewing firewall configurations, VPN connectivity, network access requirements and security-related infrastructure settings.",
  },
  {
    question: "How can I request IT support?",
    answer:
      "You can contact Mithra TechNet by phone or email. Share your technical issue, existing infrastructure details and business requirements so the team can discuss the next steps.",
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

export default function SupportPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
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
                href="tel:+919059120655 "
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                <Headset size={18} />
                Call Our Team
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100/80">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                Network Support
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                IT Maintenance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                Technical Assistance
              </span>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
            <Image
              src="/images/it-support-network-maintenance.png"
              alt="IT professional providing technical support for business network infrastructure"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTRODUCTION - ICONS INSTEAD OF IMAGE */}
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
              Mithra TechNet provides IT and network support assistance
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
                  <CheckCircle2 size={19} className="text-[#F07813]" />
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {supportAreas.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                <item.icon size={31} className="text-[#F07813]" />

                <h3 className="mt-5 font-bold text-[#102B59]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT SERVICES */}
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
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition group-hover:bg-[#102B59] group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100">
                      {service.number}
                    </span>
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

      {/* SUPPORT PROCESS */}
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

      {/* SUPPORT BENEFITS - ICONS INSTEAD OF IMAGE */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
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

            <p className="mt-4 leading-8 text-slate-600">
              Maintenance requirements depend on the infrastructure,
              equipment, network configuration and operational priorities
              of each business.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#102B59]"
            >
              Discuss Maintenance Requirements
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {maintenanceActivities.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-orange-300 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F07813]">
                  <item.icon size={25} />
                </div>

                <h3 className="font-bold text-[#102B59]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS ENVIRONMENTS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <Building2 size={32} className="mx-auto text-[#F07813]" />

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              IT Support for Different Business Environments
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Support requirements vary based on the size, infrastructure
              and operational needs of each business.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                title: "Corporate Offices",
                description:
                  "Workplace connectivity, user systems and business IT infrastructure.",
              },
              {
                icon: Server,
                title: "Manufacturing",
                description:
                  "Network connectivity and infrastructure support for operational environments.",
              },
              {
                icon: MonitorCheck,
                title: "Healthcare",
                description:
                  "Business network and computing infrastructure assistance.",
              },
              {
                icon: ShieldCheck,
                title: "Banking & Finance",
                description:
                  "Network access, connectivity and security support requirements.",
              },
              {
                icon: Laptop,
                title: "Education",
                description:
                  "Campus network, wireless and computing support requirements.",
              },
              {
                icon: MonitorCheck,
                title: "Retail",
                description:
                  "Business systems, workplace devices and network connectivity.",
              },
              {
                icon: Wifi,
                title: "Hospitality",
                description:
                  "Wireless connectivity and business IT infrastructure support.",
              },
              {
                icon: Database,
                title: "Logistics",
                description:
                  "Network and IT infrastructure assistance for business operations.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
              >
                <item.icon size={27} className="text-[#F07813]" />

                <h3 className="mt-4 font-bold text-[#102B59]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F07813]">
              Frequently Asked Questions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              IT Support Questions & Answers
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Learn more about network troubleshooting, IT maintenance
              and business infrastructure support.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6 open:border-orange-300"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-[#102B59]">
                  <span>
                    <span className="mr-3 text-orange-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {faq.question}
                  </span>

                  <span className="text-2xl text-orange-500 transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-5 border-t border-slate-100 pt-5 text-sm leading-8 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#0B1D38] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Headset size={35} className="mx-auto text-orange-400" />

          <span className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-orange-300">
            Need Technical Assistance?
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Discuss Your IT Support Requirements
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100/80">
            Contact Mithra TechNet to discuss network troubleshooting,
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
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              <Headset size={18} />
              +91 9059120655 
            </a>
          </div>

          <a
            href="mailto:info@mithratechnet.com"
            className="mt-7 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-orange-400"
          >
            info@mithratechnet.com
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
