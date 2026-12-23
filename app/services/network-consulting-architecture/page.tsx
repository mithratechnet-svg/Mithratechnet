
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Network,
  ShieldCheck,
  GitBranch,
  Workflow,
  Wifi,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Network Consulting & Architecture in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet offers network consulting and architecture services in Hyderabad. Plan secure, scalable enterprise network infrastructure for your business.",
  keywords: [
    "network consulting Hyderabad",
    "network architecture services Hyderabad",
    "enterprise network consulting",
    "network infrastructure architecture",
    "network design consulting",
    "IT network consulting company",
  ],
  alternates: {
    canonical:
      "https://mithratechnet.com/services/network-consulting-architecture",
  },
  openGraph: {
    title: "Network Consulting & Architecture in Hyderabad | Mithra TechNet",
    description:
      "Explore enterprise network consulting, architecture planning and network infrastructure solutions from Mithra TechNet.",
    url: "https://mithratechnet.com/services/network-consulting-architecture",
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Network,
    title: "Enterprise Network Architecture",
    description:
      "Plan network architectures that support business connectivity, operational requirements and future expansion.",
  },
  {
    icon: GitBranch,
    title: "Network Infrastructure Assessment",
    description:
      "Review existing network environments and identify potential improvements in architecture, performance and reliability.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Network Architecture",
    description:
      "Consider network security, access control, segmentation and protection requirements during architecture planning.",
  },
  {
    icon: Workflow,
    title: "LAN & WAN Architecture",
    description:
      "Plan local and wide area network infrastructure for offices, branches and distributed business environments.",
  },
  {
    icon: Wifi,
    title: "Wireless Network Architecture",
    description:
      "Plan enterprise wireless connectivity according to coverage, capacity, security and business requirements.",
  },
  {
    icon: Building2,
    title: "Multi-Location Network Planning",
    description:
      "Develop network architecture approaches for organizations operating across multiple offices and locations.",
  },
];

const benefits = [
  "Business-focused network architecture planning",
  "Scalable enterprise network infrastructure",
  "Improved network reliability and connectivity",
  "Security-conscious network design",
  "Network performance and capacity considerations",
  "Technology recommendations based on requirements",
];

const faqs = [
  {
    question: "What is network consulting and architecture?",
    answer:
      "Network consulting and architecture involves evaluating network requirements and planning the structure, connectivity, security and technologies needed for a reliable business network.",
  },
  {
    question: "Why is enterprise network architecture important?",
    answer:
      "A well-planned network architecture helps businesses organize connectivity, support applications, consider security requirements and prepare their infrastructure for future growth.",
  },
  {
    question: "Does Mithra TechNet provide network consulting in Hyderabad?",
    answer:
      "Mithra TechNet provides network consulting and architecture services for businesses in Hyderabad and surrounding regions.",
  },
  {
    question: "Can you help plan networks for multiple office locations?",
    answer:
      "Yes. Network architecture planning can consider connectivity between offices, branch requirements, centralized resources, security and network management.",
  },
  {
    question: "What is the difference between network design and network architecture?",
    answer:
      "Network architecture defines the overall structure and approach of a network. Network design translates that architecture into a more detailed technical plan for implementation.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Network Consulting & Architecture",
  serviceType: "Enterprise Network Consulting and Architecture",
  description:
    "Network consulting, enterprise network architecture, LAN and WAN planning, wireless architecture and secure network infrastructure consulting.",
  url: "https://mithratechnet.com/services/network-consulting-architecture",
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

export default function NetworkConsultingArchitecturePage() {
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

      {/* Hero Section */}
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
              Network Consulting & Architecture
            </span>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#F07813]">
              Network Infrastructure Solutions
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Network Consulting & Architecture in Hyderabad
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Plan a reliable, secure and scalable network infrastructure
              for your business. Mithra TechNet helps organizations
              evaluate network requirements and develop architecture
              strategies aligned with their technology and business goals.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Network Requirements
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
              Network Strategy
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Build the Right Network Architecture for Your Organization
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A reliable business network is essential for communication,
              application access, data exchange and daily operations.
              Organizations need network infrastructure that can support
              current workloads while accommodating future requirements.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet provides network consulting and architecture
              services to help businesses understand their connectivity
              needs, evaluate existing network environments and plan
              suitable enterprise network solutions.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our consulting approach considers network performance,
              security, scalability, availability and operational
              requirements.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
            <h3 className="text-2xl font-bold text-[#102B59]">
              Key Network Architecture Benefits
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
              Network Consulting & Architecture Services
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore network architecture and consulting capabilities
              designed around business connectivity and infrastructure
              requirements.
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

      {/* Consulting Process */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              Our Approach
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Our Network Consulting Process
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Understand business goals, network requirements and existing connectivity.",
              },
              {
                number: "02",
                title: "Evaluate",
                description:
                  "Review the current network environment and identify potential gaps.",
              },
              {
                number: "03",
                title: "Architect",
                description:
                  "Develop a network architecture approach based on security, performance and scalability.",
              },
              {
                number: "04",
                title: "Recommend",
                description:
                  "Present suitable network technology and implementation recommendations.",
              },
            ].map((step) => (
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
            Network Consulting Services for Businesses in Hyderabad
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Mithra TechNet is based in Hyderabad, Telangana, and provides
            network consulting and enterprise infrastructure planning
            services for businesses. Whether you are reviewing an existing
            network or planning a new network environment, contact our team
            to discuss your requirements.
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
                "Network Design & Implementation",
                "/services/network-design-implementation",
              ],
              ["SD-WAN Solutions", "/services/sd-wan-solutions"],
              ["Network Security", "/services/network-security"],
              [
                "Wireless & Wi-Fi Solutions",
                "/services/wireless-wifi-solutions",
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
              Network Consulting Frequently Asked Questions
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
            Planning Your Business Network Infrastructure?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Connect with Mithra TechNet to discuss network consulting,
            enterprise architecture and infrastructure planning.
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
