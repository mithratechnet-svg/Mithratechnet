
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Network,
  Server,
  ShieldCheck,
  Cloud,
  Settings,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT Infrastructure Consulting in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet provides IT infrastructure consulting in Hyderabad, including infrastructure assessment, network planning, server infrastructure, security and scalable IT solutions.",
  keywords: [
    "IT infrastructure consulting Hyderabad",
    "IT infrastructure services Hyderabad",
    "IT infrastructure consulting company",
    "enterprise IT infrastructure solutions",
    "IT infrastructure planning",
    "network infrastructure consulting",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/services/infrastructure-consulting",
  },
  openGraph: {
    title: "IT Infrastructure Consulting in Hyderabad | Mithra TechNet",
    description:
      "Plan, improve and manage your business IT infrastructure with Mithra TechNet.",
    url: "https://mithratechnet.com/services/infrastructure-consulting",
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const benefits = [
  "Infrastructure assessment and planning",
  "Scalable IT infrastructure architecture",
  "Network and server infrastructure planning",
  "Infrastructure security considerations",
  "Performance and reliability improvement",
  "Technology recommendations aligned with business needs",
];

const services = [
  {
    icon: Network,
    title: "Network Infrastructure Planning",
    description:
      "Plan reliable network infrastructure to support business connectivity, communication and daily operations.",
  },
  {
    icon: Server,
    title: "Server Infrastructure Consulting",
    description:
      "Evaluate server infrastructure requirements and plan suitable solutions for business workloads.",
  },
  {
    icon: ShieldCheck,
    title: "Infrastructure Security",
    description:
      "Consider security architecture, access controls and network protection as part of infrastructure planning.",
  },
  {
    icon: Cloud,
    title: "Cloud & Hybrid Infrastructure",
    description:
      "Explore infrastructure approaches that connect on-premises environments with cloud platforms.",
  },
  {
    icon: Settings,
    title: "Infrastructure Optimization",
    description:
      "Identify opportunities to improve infrastructure performance, reliability and operational efficiency.",
  },
  {
    icon: Building2,
    title: "Enterprise Infrastructure Planning",
    description:
      "Develop infrastructure plans that can support business growth, office expansion and changing technology needs.",
  },
];

const faqs = [
  {
    question: "What is IT infrastructure consulting?",
    answer:
      "IT infrastructure consulting involves assessing an organization's technology environment and recommending suitable infrastructure architecture, network, server, security and cloud solutions.",
  },
  {
    question: "Why does a business need infrastructure consulting?",
    answer:
      "Infrastructure consulting helps businesses understand their technology requirements, identify potential gaps and plan reliable, secure and scalable IT environments.",
  },
  {
    question: "Does Mithra TechNet provide IT infrastructure consulting in Hyderabad?",
    answer:
      "Mithra TechNet offers IT infrastructure consulting and related network technology services for businesses in Hyderabad and surrounding regions.",
  },
  {
    question: "Can you help plan infrastructure for a growing business?",
    answer:
      "Yes. Infrastructure planning can consider current requirements, expected business growth, connectivity, security and future technology needs.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT Infrastructure Consulting",
  serviceType: "IT Infrastructure Consulting",
  description:
    "IT infrastructure consulting, infrastructure assessment, network planning and scalable enterprise IT infrastructure solutions.",
  url: "https://mithratechnet.com/services/infrastructure-consulting",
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

export default function InfrastructureConsultingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1D38] px-6 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-sm text-blue-200">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-white">Infrastructure Consulting</span>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#F07813]">
              Mithra TechNet Services
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              IT Infrastructure Consulting in Hyderabad
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Build a reliable technology foundation for your business.
              Mithra TechNet helps organizations assess, plan and improve
              their IT infrastructure with practical, business-focused
              technology solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Requirements <ArrowRight size={18} />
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
              Infrastructure Strategy
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              Plan the Right IT Infrastructure for Your Business
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Business operations depend on reliable IT infrastructure.
              Network connectivity, servers, security and cloud environments
              need to work together to support everyday activities and
              long-term business requirements.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet provides infrastructure consulting to help
              businesses understand their current technology environment,
              identify infrastructure requirements and plan appropriate
              solutions.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Our approach considers business objectives, technical
              requirements, scalability, security and operational needs.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
            <h3 className="text-2xl font-bold text-[#102B59]">
              What We Focus On
            </h3>
            <ul className="mt-6 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-[#F07813]" size={20} />
                  <span className="text-slate-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              Our Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              IT Infrastructure Consulting Services
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Infrastructure planning and consulting across essential
              enterprise technology areas.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-xl font-bold text-[#102B59]">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {service.description}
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
              Our Infrastructure Consulting Process
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Understand your business goals, existing infrastructure and technical requirements.",
              },
              {
                number: "02",
                title: "Assess",
                description:
                  "Review infrastructure needs and identify potential improvement areas.",
              },
              {
                number: "03",
                title: "Plan",
                description:
                  "Recommend an infrastructure approach aligned with your business requirements.",
              },
              {
                number: "04",
                title: "Support",
                description:
                  "Discuss implementation requirements and ongoing infrastructure support.",
              },
            ].map((step) => (
              <div key={step.number} className="rounded-xl border border-slate-200 p-6">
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

      {/* Location SEO */}
      <section className="bg-blue-50 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-[#102B59]">
            IT Infrastructure Consulting for Businesses in Hyderabad
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Mithra TechNet is based in Hyderabad, Telangana. We work with
            businesses looking for IT infrastructure consulting, network
            planning and enterprise technology solutions. Contact our team
            to discuss your infrastructure requirements.
          </p>
        </div>
      </section>

      {/* Related Services */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#102B59]">
            Explore Related IT Services
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              ["Network Consulting & Architecture", "/services/network-consulting-architecture"],
              ["Network Design & Implementation", "/services/network-design-implementation"],
              ["Network Security", "/services/network-security"],
              ["Cloud & Hybrid Networking", "/services/cloud-hybrid-networking"],
              ["Managed IT & Network Support", "/services/managed-it-network-support"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg border border-blue-200 px-4 py-3 text-sm font-semibold text-[#102B59] transition hover:border-blue-500 hover:bg-blue-50"
              >
                {label} <ArrowRight className="ml-1 inline" size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="font-semibold uppercase tracking-widest text-[#F07813]">
              FAQs
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B59]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6"
              >
                <summary className="cursor-pointer list-none pr-6 font-semibold text-[#102B59] marker:hidden">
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
            Need IT Infrastructure Consulting?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Discuss your business technology requirements with Mithra TechNet
            and explore a suitable infrastructure approach.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Contact Mithra TechNet <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
