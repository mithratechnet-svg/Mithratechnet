
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Network,
  ShieldCheck,
  Cloud,
  GitBranch,
  Activity,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SD-WAN Solutions & Services in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet provides SD-WAN consulting and solutions in Hyderabad. Plan secure, scalable WAN connectivity, branch networking and enterprise network infrastructure.",
  keywords: [
    "SD-WAN solutions Hyderabad",
    "SD-WAN services Hyderabad",
    "SD-WAN implementation India",
    "enterprise SD-WAN solutions",
    "software defined wide area network",
    "SD-WAN consulting services",
    "branch office network solutions",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/services/sd-wan-solutions",
  },
  openGraph: {
    title: "SD-WAN Solutions & Services in Hyderabad | Mithra TechNet",
    description:
      "Explore SD-WAN consulting, branch connectivity and secure enterprise WAN solutions with Mithra TechNet.",
    url: "https://mithratechnet.com/services/sd-wan-solutions",
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Network,
    title: "SD-WAN Architecture Planning",
    description:
      "Plan software-defined WAN architecture according to business connectivity, application and network requirements.",
  },
  {
    icon: GitBranch,
    title: "Branch Office Connectivity",
    description:
      "Plan connectivity between headquarters, branch offices and distributed business locations.",
  },
  {
    icon: ShieldCheck,
    title: "Secure WAN Connectivity",
    description:
      "Consider secure communication, network segmentation and access requirements within WAN architecture.",
  },
  {
    icon: Cloud,
    title: "Cloud Connectivity",
    description:
      "Plan network connectivity between business locations, cloud platforms and on-premises infrastructure.",
  },
  {
    icon: Activity,
    title: "Network Performance Planning",
    description:
      "Evaluate application traffic, bandwidth requirements and network performance considerations.",
  },
  {
    icon: Building2,
    title: "Enterprise WAN Modernization",
    description:
      "Evaluate existing WAN environments and identify opportunities to improve network flexibility and scalability.",
  },
];

const benefits = [
  "Centralized network management considerations",
  "Flexible connectivity for branch offices",
  "Application-aware traffic management planning",
  "Secure communication between business locations",
  "Cloud and hybrid network connectivity",
  "Scalable WAN architecture for business growth",
];

const processSteps = [
  {
    number: "01",
    title: "Assess",
    description:
      "Understand your existing WAN infrastructure, business locations and connectivity requirements.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Plan an SD-WAN architecture based on applications, security and network performance needs.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "Plan deployment and configuration according to the agreed technical scope and requirements.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Review connectivity and performance against business and operational requirements.",
  },
];

const faqs = [
  {
    question: "What is SD-WAN?",
    answer:
      "SD-WAN stands for Software-Defined Wide Area Network. It is an approach to managing wide area network connectivity through software-based control and centralized network policies.",
  },
  {
    question: "What are the benefits of SD-WAN for businesses?",
    answer:
      "Depending on the solution and network environment, SD-WAN can support centralized management, flexible branch connectivity, application-aware traffic handling and integration with cloud services.",
  },
  {
    question: "Does Mithra TechNet provide SD-WAN services in Hyderabad?",
    answer:
      "Mithra TechNet offers SD-WAN consulting and network infrastructure planning services for businesses in Hyderabad and surrounding regions.",
  },
  {
    question: "Can SD-WAN connect multiple branch offices?",
    answer:
      "Yes. SD-WAN architecture can be designed to connect headquarters, branch offices and other distributed business locations based on connectivity and security requirements.",
  },
  {
    question: "Is SD-WAN suitable for cloud-based businesses?",
    answer:
      "SD-WAN can support connectivity between business locations and cloud environments. Suitability depends on application requirements, existing infrastructure and the chosen SD-WAN solution.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SD-WAN Solutions",
  serviceType: "Software-Defined Wide Area Network Consulting",
  description:
    "SD-WAN consulting, enterprise WAN architecture, branch connectivity planning, secure WAN connectivity and cloud network integration.",
  url: "https://mithratechnet.com/services/sd-wan-solutions",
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

export default function SDWANPage() {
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
            <span className="text-white">SD-WAN Solutions</span>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#F07813]">
              Enterprise WAN Connectivity
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              SD-WAN Solutions & Services in Hyderabad
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Plan flexible, secure and scalable wide area network
              connectivity for your business. Mithra TechNet helps
              organizations evaluate SD-WAN architecture and branch
              connectivity requirements for modern enterprise networks.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss SD-WAN Requirements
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
              Software-Defined Networking
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Modernize Business Connectivity with SD-WAN
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Businesses operating across multiple locations need
              dependable connectivity to access applications, share
              information and communicate between offices. Traditional
              WAN environments may require careful planning as business
              applications and cloud usage increase.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Software-Defined Wide Area Networking (SD-WAN) provides a
              software-driven approach to managing WAN connectivity.
              It can help organizations plan centralized network policies,
              branch connectivity and application-aware traffic handling.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet helps businesses assess their network
              requirements and explore suitable SD-WAN architecture
              approaches based on their existing infrastructure and
              operational needs.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
            <h3 className="text-2xl font-bold text-[#102B59]">
              SD-WAN Planning Considerations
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
              SD-WAN Consulting & Network Solutions
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore SD-WAN architecture and connectivity planning
              capabilities for enterprise and distributed business
              environments.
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
              Our SD-WAN Consulting Process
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
            SD-WAN Services for Businesses in Hyderabad
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Mithra TechNet is based in Hyderabad, Telangana, and supports
            businesses looking for SD-WAN consulting, enterprise WAN
            architecture and branch connectivity planning. Contact our
            team to discuss your network modernization requirements.
          </p>
        </div>
      </section>

      {/* Related Services */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#102B59]">
            Explore Related Network & IT Services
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
              [
                "Network Design & Implementation",
                "/services/network-design-implementation",
              ],
              ["Cloud & Hybrid Networking", "/services/cloud-hybrid-networking"],
              ["Network Security", "/services/network-security"],
              [
                "Managed IT & Network Support",
                "/services/managed-it-network-support",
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
              Frequently Asked Questions About SD-WAN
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
            Looking for SD-WAN Solutions for Your Business?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Talk to Mithra TechNet about SD-WAN consulting, enterprise
            WAN connectivity and network architecture planning.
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
