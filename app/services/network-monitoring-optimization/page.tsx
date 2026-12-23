
import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Gauge,
  Network,
  Search,
  ShieldCheck,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";

const siteUrl = "https://mithratechnet.com";
const pageUrl = `${siteUrl}/services/network-monitoring-optimization`;

export const metadata: Metadata = {
  title:
    "Network Monitoring & Optimization Services in Hyderabad | Mithra TechNet",
  description:
    "Improve network visibility, performance and reliability with network monitoring and optimization services in Hyderabad. Get expert network assessment, performance analysis and proactive support from Mithra TechNet.",
  keywords: [
    "network monitoring services in Hyderabad",
    "network optimization services Hyderabad",
    "network performance monitoring",
    "IT network monitoring Hyderabad",
    "network troubleshooting services",
    "network performance optimization",
    "network infrastructure monitoring",
    "proactive network monitoring",
    "network health assessment",
    "network management services Hyderabad",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Network Monitoring & Optimization Services in Hyderabad | Mithra TechNet",
    description:
      "Monitor, analyze and optimize your business network infrastructure with Mithra TechNet.",
    url: pageUrl,
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const services = [
  {
    icon: Activity,
    title: "Network Health Monitoring",
    description:
      "Monitor network availability, device health and infrastructure status to identify potential issues and maintain reliable connectivity.",
  },
  {
    icon: Gauge,
    title: "Network Performance Analysis",
    description:
      "Evaluate bandwidth usage, latency, packet loss and network utilization to understand performance bottlenecks.",
  },
  {
    icon: Bell,
    title: "Alerts & Incident Visibility",
    description:
      "Define monitoring thresholds and alerting approaches to help IT teams identify network events and respond promptly.",
  },
  {
    icon: Search,
    title: "Network Troubleshooting",
    description:
      "Analyze connectivity problems, performance degradation and recurring network issues through structured troubleshooting.",
  },
  {
    icon: TrendingUp,
    title: "Network Optimization",
    description:
      "Identify opportunities to improve network efficiency through configuration reviews, traffic analysis and capacity planning.",
  },
  {
    icon: ShieldCheck,
    title: "Network Reliability Review",
    description:
      "Review network availability, device configurations and operational practices to identify reliability and security improvement areas.",
  },
];

const process = [
  {
    number: "01",
    title: "Network Assessment",
    description:
      "Understand your existing network infrastructure, devices, connectivity requirements and operational challenges.",
  },
  {
    number: "02",
    title: "Monitoring Planning",
    description:
      "Identify the network components, performance metrics, monitoring requirements and alerting priorities.",
  },
  {
    number: "03",
    title: "Performance Analysis",
    description:
      "Review network performance data, utilization patterns and recurring issues to identify areas for improvement.",
  },
  {
    number: "04",
    title: "Optimization Recommendations",
    description:
      "Provide practical recommendations for improving network performance, visibility, reliability and capacity.",
  },
  {
    number: "05",
    title: "Review & Improvement",
    description:
      "Review outcomes and identify further improvements based on changing business and network requirements.",
  },
];

const faqs = [
  {
    question: "What is network monitoring?",
    answer:
      "Network monitoring is the process of observing network devices, connectivity, availability and performance. It helps IT teams identify issues and understand the health of their network infrastructure.",
  },
  {
    question: "Why is network performance optimization important?",
    answer:
      "Network performance optimization helps identify bottlenecks, inefficient configurations and connectivity problems. It can improve network responsiveness, resource utilization and overall operational reliability.",
  },
  {
    question: "What network parameters can be monitored?",
    answer:
      "Depending on the infrastructure and monitoring platform, common parameters include device availability, bandwidth utilization, latency, packet loss, interface status, CPU usage and memory utilization.",
  },
  {
    question: "Can you assess an existing business network?",
    answer:
      "Yes. Mithra TechNet can assess an existing network environment, review its architecture and performance requirements, and identify opportunities for monitoring and optimization.",
  },
  {
    question: "Do you provide network monitoring services in Hyderabad?",
    answer:
      "Mithra TechNet is based in Hyderabad and offers network consulting, monitoring planning and optimization services for businesses in Hyderabad and other locations, depending on project requirements.",
  },
  {
    question: "How do I get started with network optimization?",
    answer:
      "Contact Mithra TechNet with details about your network environment, current challenges and business requirements. We can discuss an appropriate assessment and optimization approach.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Network Monitoring & Optimization Services",
  serviceType: "Network Monitoring and Network Performance Optimization",
  description:
    "Network monitoring, performance analysis, troubleshooting and optimization consulting for business network infrastructure.",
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

export default function NetworkMonitoringOptimizationPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* Structured Data */}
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
              <Link
                href="/services"
                className="transition hover:text-white"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-white">
                Network Monitoring & Optimization
              </span>
            </div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
              <Activity size={16} />
              Network Performance & Visibility
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Network Monitoring & Optimization Services in{" "}
              <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
                Hyderabad
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Improve network visibility, identify performance bottlenecks
              and support reliable business connectivity. Mithra TechNet
              helps organizations assess, monitor and optimize their network
              infrastructure through structured network performance
              analysis and consulting.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Network Requirements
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
                "Network Visibility",
                "Performance Analysis",
                "Optimization Planning",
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
              Network Monitoring Services
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B1D38] md:text-4xl">
              Understand Your Network. Improve Its Performance.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Business operations depend on stable network connectivity.
              Slow applications, unexpected downtime, bandwidth limitations
              and recurring connectivity issues can affect employee
              productivity and business operations.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Network monitoring and optimization help organizations
              understand infrastructure performance, identify potential
              problems and make informed decisions about network improvements.
              Mithra TechNet provides network assessment and optimization
              consulting based on your existing environment and business
              requirements.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-orange-600"
            >
              Request a Network Assessment
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 p-8 md:p-10">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Network Overview
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#0B1D38]">
                      Performance Visibility
                    </h3>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <BarChart3 size={25} />
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {[
                    { label: "Network Availability", value: "Device status" },
                    { label: "Bandwidth Utilization", value: "Traffic usage" },
                    { label: "Latency & Packet Loss", value: "Connection quality" },
                    { label: "Device Health", value: "Infrastructure status" },
                  ].map((item, index) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-slate-700">
                          {item.label}
                        </span>
                        <span className="text-xs text-slate-500">
                          {item.value}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                          style={{ width: `${90 - index * 12}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                  <Activity className="text-blue-600" size={22} />
                  <p className="text-sm leading-6 text-slate-600">
                    Better visibility supports informed network management
                    decisions.
                  </p>
                </div>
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
              What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Our Network Monitoring & Optimization Services
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Practical network monitoring and optimization services to help
              businesses understand infrastructure health and improve network
              performance.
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

      {/* Why Monitoring */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Business Benefits
              </span>
              <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
                Why Invest in Network Monitoring and Optimization?
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                A well-understood network environment makes it easier to
                identify issues, plan infrastructure improvements and manage
                business connectivity requirements.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Identify network performance issues and bottlenecks.",
                  "Improve visibility into devices and network availability.",
                  "Understand bandwidth usage and traffic patterns.",
                  "Support proactive troubleshooting and maintenance planning.",
                  "Make informed network capacity and upgrade decisions.",
                  "Improve operational awareness of network infrastructure.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 shrink-0 text-blue-600"
                      size={20}
                    />
                    <p className="text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0B1D38] p-8 text-white md:p-10">
              <div className="mb-8 inline-flex rounded-xl bg-blue-400/10 p-4 text-cyan-300">
                <Zap size={30} />
              </div>

              <h3 className="text-2xl font-bold">
                Build a More Visible and Efficient Network
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Network monitoring is not only about identifying downtime.
                It also helps IT teams understand infrastructure behavior,
                investigate recurring problems and plan improvements based on
                actual network requirements.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Performance and capacity assessment",
                  "Network configuration review",
                  "Monitoring requirements planning",
                  "Optimization recommendations",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-white/10 pb-4"
                  >
                    <CheckCircle2 className="text-cyan-400" size={19} />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Talk to Our Team
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Monitoring Parameters */}
      <section className="bg-blue-50/70 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Monitoring Focus Areas
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              What Should Your Network Monitoring Cover?
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Monitoring requirements depend on your infrastructure,
              applications and business priorities. These are common areas
              considered during a network monitoring assessment.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Network,
                title: "Device Availability",
                description:
                  "Monitor routers, switches, firewalls and other network devices.",
              },
              {
                icon: Gauge,
                title: "Bandwidth Usage",
                description:
                  "Understand network traffic, utilization and capacity requirements.",
              },
              {
                icon: Activity,
                title: "Latency & Packet Loss",
                description:
                  "Review connection quality and identify communication issues.",
              },
              {
                icon: Wrench,
                title: "Device Health",
                description:
                  "Review interface status, CPU, memory and device health indicators.",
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
              Our Network Monitoring & Optimization Process
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A structured approach to understanding your existing network
              and identifying practical improvement opportunities.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg"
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
                Network Optimization for Different Business Environments
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Different organizations have different connectivity,
                availability and network performance requirements. Monitoring
                and optimization should be aligned with the way each business
                operates.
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
                "Data Centers",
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
            Network Monitoring & Optimization Services in Hyderabad
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mithra TechNet supports businesses looking to improve network
            performance, infrastructure visibility and connectivity
            management in Hyderabad. Whether you operate a corporate office,
            technology environment, manufacturing facility or multi-location
            network, understanding your network health is important for
            reliable business operations.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            We help organizations review existing network environments,
            understand performance challenges and plan suitable monitoring
            and optimization improvements. Contact our team to discuss your
            network requirements in Hyderabad and across India.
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
              Related Network & IT Services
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
                title: "Network Security",
                href: "/services/network-security",
              },
              {
                title: "Routing & Switching",
                href: "/services/routing-switching",
              },
              {
                title: "Data Center Networking",
                href: "/services/data-center-networking",
              },
              {
                title: "SD-WAN Solutions",
                href: "/services/sd-wan-solutions",
              },
              {
                title: "Cloud & Hybrid Networking",
                href: "/services/cloud-hybrid-networking",
              },
              {
                title: "Managed IT & Network Support",
                href: "/services/managed-it-network-support",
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
            <Activity size={32} />
          </div>

          <h2 className="mt-7 text-3xl font-bold text-white md:text-5xl">
            Ready to Improve Your Network Performance?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Discuss your network monitoring, troubleshooting and optimization
            requirements with Mithra TechNet. Let us help you identify
            practical ways to improve network visibility and reliability.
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
