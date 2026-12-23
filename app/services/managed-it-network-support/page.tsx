
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Headset,
  Laptop,
  Network,
  Server,
  ShieldCheck,
  Settings,
  Activity,
  Clock,
  Wrench,
  Users,
} from "lucide-react";

const siteUrl = "https://mithratechnet.com";
const pageUrl = `${siteUrl}/services/managed-it-network-support`;

export const metadata: Metadata = {
  title:
    "Managed IT & Network Support Services in Hyderabad | Mithra TechNet",
  description:
    "Get managed IT and network support services in Hyderabad. Mithra TechNet helps businesses with IT infrastructure support, network troubleshooting, maintenance planning and technical consulting.",
  keywords: [
    "managed IT services in Hyderabad",
    "IT support services Hyderabad",
    "network support services Hyderabad",
    "managed network services",
    "IT infrastructure support",
    "business IT support Hyderabad",
    "network troubleshooting services",
    "IT maintenance services",
    "IT network management",
    "corporate IT support Hyderabad",
    "IT support company Hyderabad",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Managed IT & Network Support Services in Hyderabad | Mithra TechNet",
    description:
      "Business IT support, network troubleshooting and infrastructure consulting services from Mithra TechNet.",
    url: pageUrl,
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const services = [
  {
    icon: Headset,
    title: "IT Technical Support",
    description:
      "Support business IT environments by identifying technical issues, reviewing system requirements and helping teams plan appropriate solutions.",
  },
  {
    icon: Network,
    title: "Network Support & Troubleshooting",
    description:
      "Investigate connectivity problems, network performance issues and infrastructure challenges affecting business operations.",
  },
  {
    icon: Server,
    title: "IT Infrastructure Support",
    description:
      "Review servers, network devices and supporting infrastructure to help maintain a reliable business IT environment.",
  },
  {
    icon: ShieldCheck,
    title: "IT Security & Configuration Review",
    description:
      "Review network configurations, access requirements and infrastructure security practices to identify improvement opportunities.",
  },
  {
    icon: Settings,
    title: "IT Maintenance Planning",
    description:
      "Plan infrastructure reviews, maintenance activities and configuration checks based on your business and operational requirements.",
  },
  {
    icon: Activity,
    title: "Network Performance Support",
    description:
      "Analyze bandwidth, connectivity and network health to help identify bottlenecks and improve infrastructure performance.",
  },
];

const supportAreas = [
  "Network connectivity and troubleshooting",
  "Router and switch configuration reviews",
  "Server and infrastructure assessment",
  "Wi-Fi and wireless network support",
  "Network performance analysis",
  "IT infrastructure maintenance planning",
  "Network security configuration reviews",
  "IT procurement and upgrade guidance",
];

const process = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "Discuss your business environment, existing IT infrastructure and current technical challenges.",
  },
  {
    number: "02",
    title: "Assess Infrastructure",
    description:
      "Review relevant systems, network devices, connectivity and infrastructure requirements.",
  },
  {
    number: "03",
    title: "Identify Issues",
    description:
      "Analyze technical problems, infrastructure gaps and areas that require attention.",
  },
  {
    number: "04",
    title: "Recommend Solutions",
    description:
      "Provide practical support recommendations and an approach aligned with your business needs.",
  },
  {
    number: "05",
    title: "Review & Improve",
    description:
      "Review the agreed support requirements and identify further infrastructure improvements.",
  },
];

const faqs = [
  {
    question: "What are managed IT and network support services?",
    answer:
      "Managed IT and network support services help businesses maintain and manage their IT infrastructure. They can include technical support, network troubleshooting, infrastructure reviews, maintenance planning and performance assessment.",
  },
  {
    question: "What types of IT support does Mithra TechNet offer?",
    answer:
      "Mithra TechNet provides IT and network consulting support covering network troubleshooting, infrastructure assessment, network performance reviews, configuration guidance and IT maintenance planning.",
  },
  {
    question: "Do you provide network support for offices in Hyderabad?",
    answer:
      "Mithra TechNet is based in Hyderabad and can discuss network support and infrastructure consulting requirements for businesses in Hyderabad and other locations, subject to project scope.",
  },
  {
    question: "Can you help troubleshoot existing network problems?",
    answer:
      "Yes. We can review network connectivity, device configurations, performance concerns and infrastructure requirements to help identify possible causes and recommend suitable corrective actions.",
  },
  {
    question: "Can small and medium businesses use your IT support services?",
    answer:
      "Yes. IT and network support requirements can be assessed for small, medium and growing businesses based on their infrastructure, operational needs and support scope.",
  },
  {
    question: "Do you provide ongoing managed IT support contracts?",
    answer:
      "Ongoing support arrangements depend on the required services, coverage, response expectations and project scope. Contact Mithra TechNet to discuss your requirements and available engagement options.",
  },
  {
    question: "How can I request IT support?",
    answer:
      "You can contact Mithra TechNet by phone, email or through the website contact page. Share your IT infrastructure details and the issues you are experiencing so the team can understand your requirements.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Managed IT & Network Support Services",
  serviceType: "Managed IT Support and Network Support",
  description:
    "IT infrastructure support, network troubleshooting, technical consulting, maintenance planning and network performance assessment for businesses.",
  url: pageUrl,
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
  areaServed: [
    {
      "@type": "City",
      name: "Hyderabad",
    },
    {
      "@type": "State",
      name: "Telangana",
    },
    {
      "@type": "Country",
      name: "India",
    },
  ],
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

export default function ManagedITNetworkSupportPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* SEO Structured Data */}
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
      <section className="relative overflow-hidden bg-[#0B1D38]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.28),transparent_35%)]" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-blue-400/10" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-blue-400/10" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-blue-200">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="transition hover:text-white">
                Services
              </Link>
              <span>/</span>
              <span className="text-white">
                Managed IT & Network Support
              </span>
            </div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
              <Headset size={16} />
              Business IT & Network Support
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Managed IT & Network Support Services in{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Hyderabad
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Keep your business technology and network infrastructure
              running smoothly with structured IT support and network
              consulting. Mithra TechNet helps businesses assess IT
              environments, troubleshoot network issues and plan practical
              infrastructure improvements.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Request IT Support
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+919059120655 "
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Call +91 9059120655 
              </a>
            </div>

            <div className="mt-12 grid max-w-3xl grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {[
                "IT Infrastructure Support",
                "Network Troubleshooting",
                "Technical Consulting",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="shrink-0 text-cyan-400" size={19} />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Managed IT Support
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B1D38] md:text-4xl">
              Reliable IT Infrastructure Support for Your Business
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Business operations depend on reliable computers, servers,
              networks and IT systems. Technical issues, connectivity
              interruptions and infrastructure limitations can affect
              productivity and day-to-day operations.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Managed IT and network support help organizations understand
              their technology environment, address technical challenges and
              plan maintenance activities. Mithra TechNet works with
              businesses to review infrastructure requirements and identify
              suitable support and improvement options.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-orange-600"
            >
              Discuss Your IT Requirements
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 p-8 md:p-10">
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-xl shadow-blue-900/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Business Technology
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0B1D38]">
                    IT Support Areas
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Laptop size={26} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {[
                  "IT Infrastructure",
                  "Network Connectivity",
                  "Server Environment",
                  "Security & Configuration",
                  "Technical Troubleshooting",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"
                  >
                    <CheckCircle2
                      className="shrink-0 text-blue-600"
                      size={20}
                    />
                    <span className="text-sm font-semibold text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our IT Support Services
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Complete IT & Network Support Solutions
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Support your business technology with infrastructure reviews,
              network troubleshooting and practical IT consulting services.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#0B1D38]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support Areas */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="rounded-3xl bg-[#0B1D38] p-8 text-white md:p-10">
            <div className="mb-7 inline-flex rounded-xl bg-blue-400/10 p-4 text-cyan-300">
              <Wrench size={30} />
            </div>

            <h2 className="text-2xl font-bold md:text-3xl">
              IT Support for Your Existing Infrastructure
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Whether you are facing network connectivity problems,
              infrastructure limitations or technical configuration
              challenges, the right assessment can help identify the next
              steps.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </Link>
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Support Coverage
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              IT & Network Support Areas
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We can review different parts of your business IT environment
              based on your requirements and agreed project scope.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {supportAreas.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-blue-600"
                    size={19}
                  />
                  <span className="text-sm leading-6 text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="bg-blue-50/70 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Business Benefits
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Why Does Your Business Need IT Support?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A structured approach to IT support helps businesses understand
              technical issues, manage infrastructure requirements and plan
              improvements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                title: "Better Issue Visibility",
                description:
                  "Identify and understand IT and network problems affecting business operations.",
              },
              {
                icon: ShieldCheck,
                title: "Improved Infrastructure Awareness",
                description:
                  "Review infrastructure configurations and identify areas requiring attention.",
              },
              {
                icon: Users,
                title: "Business Productivity",
                description:
                  "Support employees with a more organized and reliable technology environment.",
              },
              {
                icon: Settings,
                title: "Planned Maintenance",
                description:
                  "Prepare infrastructure review and maintenance activities around business needs.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-blue-100 bg-white p-6"
                >
                  <Icon className="text-blue-600" size={28} />
                  <h3 className="mt-5 font-bold text-[#0B1D38]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Approach
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Our IT Support Process
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We follow a structured approach to understand your IT
              environment and recommend suitable support solutions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg"
              >
                <span className="text-4xl font-extrabold text-blue-100">
                  {step.number}
                </span>

                <h3 className="mt-5 text-lg font-bold text-[#0B1D38]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-slate-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Industries We Support
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
                IT Support for Different Business Environments
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Every business has different technology requirements.
                IT support should be aligned with its infrastructure,
                applications, connectivity needs and operational priorities.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                "IT & Technology",
                "Corporate Offices",
                "Healthcare",
                "Education",
                "Manufacturing",
                "Retail & Commercial",
                "Multi-Location Businesses",
                "Professional Services",
              ].map((industry) => (
                <div
                  key={industry}
                  className="flex min-h-20 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <CheckCircle2
                    className="shrink-0 text-blue-600"
                    size={19}
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    {industry}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hyderabad SEO Section */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Hyderabad, Telangana
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
            Managed IT & Network Support Services in Hyderabad
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mithra TechNet provides IT and network consulting support for
            businesses in Hyderabad. From corporate offices and technology
            companies to growing organizations with multiple locations,
            businesses need reliable IT infrastructure and effective network
            management to support daily operations.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Our services focus on understanding existing IT environments,
            reviewing network infrastructure, troubleshooting technical
            challenges and identifying practical improvement opportunities.
            Contact Mithra TechNet to discuss your IT support requirements
            in Hyderabad and across India.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800"
            >
              Contact Mithra TechNet
              <ArrowRight size={18} />
            </Link>

            <a
              href="mailto:info@mithratechnet.com"
              className="font-semibold text-blue-700 hover:text-orange-600"
            >
              info@mithratechnet.com
            </a>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-slate-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Explore More
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Related IT & Network Services
            </h2>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                title: "Network Monitoring & Optimization",
                href: "/services/network-monitoring-optimization",
              },
              {
                title: "Network Security",
                href: "/services/network-security",
              },
              {
                title: "IT & Network Procurement",
                href: "/services/it-network-procurement",
              },
              {
                title: "Wireless & Wi-Fi Solutions",
                href: "/services/wireless-wifi-solutions",
              },
              {
                title: "Data Center Networking",
                href: "/services/data-center-networking",
              },
              {
                title: "Cloud & Hybrid Networking",
                href: "/services/cloud-hybrid-networking",
              },
            ].map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
              >
                <span className="font-semibold text-[#0B1D38] transition group-hover:text-blue-700">
                  {service.title}
                </span>

                <ArrowRight
                  size={19}
                  className="shrink-0 text-blue-600 transition group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              FAQs
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6 open:border-blue-200 open:bg-blue-50/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0B1D38]">
                  {faq.question}
                  <span className="text-2xl text-blue-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#0B1D38] px-6 py-20 md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(37,99,235,0.25),transparent_40%)]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-400/10 text-cyan-300">
            <Headset size={32} />
          </div>

          <h2 className="mt-7 text-3xl font-bold text-white md:text-5xl">
            Need Reliable IT & Network Support?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Talk to Mithra TechNet about your IT infrastructure, network
            troubleshooting and technical support requirements. Let us
            discuss a practical approach for your business.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Get in Touch
              <ArrowRight size={19} />
            </Link>

            <a
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              +91 9059120655 
            </a>
          </div>

          <p className="mt-7 text-sm text-slate-400">
            Mithra TechNet | Hyderabad, Telangana, India
          </p>
        </div>
      </section>
    </main>
  );
}
