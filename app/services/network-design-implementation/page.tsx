
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Network,
  Cable,
  Router,
  ShieldCheck,
  Wifi,
  Settings,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Network Design & Implementation in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet provides network design and implementation services in Hyderabad, including LAN, WAN, enterprise network deployment, switching and secure connectivity solutions.",
  keywords: [
    "network design services Hyderabad",
    "network implementation Hyderabad",
    "LAN WAN solutions Hyderabad",
    "enterprise network installation",
    "network infrastructure deployment",
    "office network setup Hyderabad",
  ],
  alternates: {
    canonical:
      "https://mithratechnet.com/services/network-design-implementation",
  },
  openGraph: {
    title: "Network Design & Implementation in Hyderabad | Mithra TechNet",
    description:
      "Plan and implement reliable enterprise network infrastructure with Mithra TechNet.",
    url: "https://mithratechnet.com/services/network-design-implementation",
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Network,
    title: "Enterprise Network Design",
    description:
      "Plan network infrastructure according to business connectivity, application, capacity and operational requirements.",
  },
  {
    icon: Cable,
    title: "LAN Network Solutions",
    description:
      "Plan and implement local area network infrastructure for offices, workplaces and business environments.",
  },
  {
    icon: Router,
    title: "WAN Network Solutions",
    description:
      "Plan wide area network connectivity to support communication between offices and distributed locations.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Network Deployment",
    description:
      "Consider network security, access controls and protection requirements during network implementation.",
  },
  {
    icon: Wifi,
    title: "Wireless Network Implementation",
    description:
      "Plan wireless network deployment based on coverage, capacity, connectivity and security requirements.",
  },
  {
    icon: Settings,
    title: "Network Configuration",
    description:
      "Configure network infrastructure components according to the approved network design and technical requirements.",
  },
];

const benefits = [
  "Structured network planning and deployment",
  "Reliable business connectivity",
  "Scalable network infrastructure",
  "LAN and WAN implementation planning",
  "Secure network configuration considerations",
  "Network performance and capacity planning",
];

const processSteps = [
  {
    number: "01",
    title: "Requirement Analysis",
    description:
      "Understand your office layout, business requirements, users and connectivity needs.",
  },
  {
    number: "02",
    title: "Network Design",
    description:
      "Prepare a suitable network design based on infrastructure, performance and security requirements.",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "Plan and carry out network deployment and configuration according to the agreed scope.",
  },
  {
    number: "04",
    title: "Testing & Review",
    description:
      "Review network connectivity and configuration against the agreed technical requirements.",
  },
];

const faqs = [
  {
    question: "What is network design and implementation?",
    answer:
      "Network design and implementation involves planning the structure of a business network and deploying the required network infrastructure, connectivity and configurations.",
  },
  {
    question: "What types of networks can be designed?",
    answer:
      "Depending on business requirements, network planning can include LAN, WAN, enterprise office networks, wireless networks and connectivity between multiple locations.",
  },
  {
    question: "Does Mithra TechNet provide network implementation in Hyderabad?",
    answer:
      "Mithra TechNet provides network design and implementation services for businesses in Hyderabad and surrounding regions.",
  },
  {
    question: "Can you help set up a new office network?",
    answer:
      "Yes. Network requirements for a new office can be assessed, including connectivity, switching, wireless access, security and future expansion.",
  },
  {
    question: "Why is professional network design important?",
    answer:
      "A structured network design helps organize connectivity, improve manageability, consider security requirements and support future infrastructure growth.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Network Design & Implementation",
  serviceType: "Enterprise Network Design and Implementation",
  description:
    "Enterprise network design, LAN and WAN planning, network infrastructure deployment and network configuration services.",
  url: "https://mithratechnet.com/services/network-design-implementation",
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

export default function NetworkDesignImplementationPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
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

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1D38] px-6 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-blue-200">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-white">
              Network Design & Implementation
            </span>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#F07813]">
              Enterprise Network Solutions
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Network Design & Implementation Services in Hyderabad
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Build a reliable network infrastructure for your business.
              Mithra TechNet helps organizations plan and implement
              enterprise network solutions based on connectivity,
              performance, security and business requirements.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Network Project
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+919059120655 "
                className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Call +91 9059120655 
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              Network Planning & Deployment
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Reliable Network Infrastructure for Modern Businesses
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Business networks connect employees, devices, applications
              and essential technology systems. A properly planned
              network infrastructure helps organizations maintain
              connectivity and support everyday operations.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet provides network design and implementation
              services to help businesses plan network infrastructure
              according to their technical requirements and operational
              objectives.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              From office network planning to enterprise connectivity,
              network design should consider performance, security,
              manageability and future expansion.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
            <h3 className="text-2xl font-bold text-[#102B59]">
              Network Infrastructure Benefits
            </h3>

            <ul className="mt-6 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-[#F07813]"
                    size={20}
                  />
                  <span className="text-slate-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              Our Capabilities
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Network Design & Implementation Solutions
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Network infrastructure planning and deployment capabilities
              to address different business connectivity requirements.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-[#102B59]">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              Our Approach
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Our Network Implementation Process
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200 p-6"
              >
                <span className="text-3xl font-bold text-[#F07813]">
                  {step.number}
                </span>

                <h3 className="mt-4 text-xl font-bold text-[#102B59]">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hyderabad SEO */}
      <section className="bg-blue-50 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-[#102B59]">
            Network Design & Implementation in Hyderabad
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Mithra TechNet is based in Hyderabad, Telangana, and supports
            businesses looking for network design, LAN and WAN planning,
            enterprise network implementation and infrastructure
            connectivity solutions. Contact our team to discuss your
            network project requirements.
          </p>
        </div>
      </section>

      {/* Related Services */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#102B59]">
            Explore Related IT & Network Services
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              [
                "Infrastructure Consulting",
                "/services/infrastructure-consulting",
              ],
              [
                "Network Consulting & Architecture",
                "/services/network-consulting-architecture",
              ],
              ["SD-WAN Solutions", "/services/sd-wan-solutions"],
              ["Network Security", "/services/network-security"],
              [
                "Wireless & Wi-Fi Solutions",
                "/services/wireless-wifi-solutions",
              ],
              [
                "Network Monitoring & Optimization",
                "/services/network-monitoring-optimization",
              ],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg border border-blue-200 px-4 py-3 text-sm font-semibold text-[#102B59] transition hover:border-blue-500 hover:bg-blue-50"
              >
                {label}
                <ArrowRight className="ml-1 inline" size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              FAQs
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59]">
              Network Design & Implementation FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6"
              >
                <summary className="cursor-pointer list-none pr-6 font-semibold text-[#102B59]">
                  {faq.question}
                  <span className="float-right text-[#F07813] group-open:rotate-45">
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
      <section className="bg-[#0B1D38] px-6 py-16 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Plan Your Business Network?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Connect with Mithra TechNet to discuss your network design,
            implementation and enterprise infrastructure requirements.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Contact Mithra TechNet
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
