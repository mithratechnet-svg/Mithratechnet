
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Server,
  Network,
  Database,
  ShieldCheck,
  Cable,
  Workflow,
  Layers,
  Settings,
  Building2,
  CheckCircle2,
  Lock,
  Activity,
  Phone,
  Mail,
} from "lucide-react";

const siteUrl = "https://www.mithratechnet.com";

export const metadata: Metadata = {
  title: "Data Center Networking Services in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet offers data center networking consulting in Hyderabad, including network architecture, server connectivity, switching, routing, security and infrastructure planning.",
  keywords: [
    "data center networking services in Hyderabad",
    "data center network consulting",
    "data center network design",
    "data center infrastructure consulting",
    "enterprise data center networking",
    "data center switching solutions",
    "server network connectivity",
    "data center network architecture",
    "network infrastructure planning Hyderabad",
    "data center security architecture",
    "data center network optimization",
    "enterprise network solutions",
  ],
  alternates: {
    canonical: `${siteUrl}/services/data-center-networking`,
  },
  openGraph: {
    title: "Data Center Networking Services in Hyderabad | Mithra TechNet",
    description:
      "Plan enterprise data center connectivity with network architecture, routing, switching, server connectivity and infrastructure consulting.",
    url: `${siteUrl}/services/data-center-networking`,
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Network,
    title: "Data Center Network Architecture",
    description:
      "Plan structured network architecture for data center environments based on server connectivity, application requirements and infrastructure growth.",
  },
  {
    icon: Server,
    title: "Server Connectivity Planning",
    description:
      "Evaluate network connectivity requirements between physical servers, virtual environments, storage systems and business applications.",
  },
  {
    icon: Workflow,
    title: "Data Center Routing and Switching",
    description:
      "Plan routing and switching architecture to support communication between servers, network segments and connected infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Data Center Network Security",
    description:
      "Consider network segmentation, access control, firewall requirements and security architecture for critical infrastructure environments.",
  },
  {
    icon: Layers,
    title: "Network Segmentation and VLAN Planning",
    description:
      "Structure network segments according to server roles, applications, departments and infrastructure security requirements.",
  },
  {
    icon: Activity,
    title: "Network Performance Planning",
    description:
      "Review bandwidth, traffic flow, redundancy and connectivity requirements to identify network performance and capacity considerations.",
  },
];

const process = [
  {
    number: "01",
    title: "Infrastructure Assessment",
    description:
      "Understand your existing data center environment, servers, storage, applications, network devices and connectivity requirements.",
  },
  {
    number: "02",
    title: "Network Architecture Design",
    description:
      "Plan network topology, routing, switching, segmentation and connectivity based on the infrastructure requirements.",
  },
  {
    number: "03",
    title: "Security and Scalability Planning",
    description:
      "Consider network access, security boundaries, redundancy, capacity and future infrastructure expansion.",
  },
  {
    number: "04",
    title: "Architecture Review",
    description:
      "Review the proposed network design and identify opportunities to improve manageability, connectivity and infrastructure readiness.",
  },
];

const faqs = [
  {
    question: "What is data center networking?",
    answer:
      "Data center networking refers to the network infrastructure that connects servers, storage systems, applications, switches, routers and other devices within a data center. It enables communication between systems and connectivity to external networks.",
  },
  {
    question: "Why is data center network architecture important?",
    answer:
      "A structured data center network architecture helps organize connectivity, manage network traffic, support security policies and plan for infrastructure expansion. It also helps businesses understand network dependencies and performance requirements.",
  },
  {
    question: "What is the role of switches in a data center?",
    answer:
      "Network switches connect servers and other devices within the data center network. They forward traffic between connected devices and support network segmentation and connectivity design.",
  },
  {
    question: "What is network segmentation in a data center?",
    answer:
      "Network segmentation divides infrastructure into separate logical network areas. It can help separate applications, servers, storage and management traffic according to security and operational requirements.",
  },
  {
    question: "Can data center networking support cloud and hybrid environments?",
    answer:
      "Yes. Data center network architecture can be planned to support connectivity between on-premises infrastructure, cloud platforms and hybrid environments, while considering routing, security and access requirements.",
  },
  {
    question: "Does Mithra TechNet provide data center networking consulting in Hyderabad?",
    answer:
      "Mithra TechNet provides network infrastructure consulting for businesses in Hyderabad, including data center network architecture and connectivity planning based on project requirements.",
  },
  {
    question: "How can I discuss a data center networking project?",
    answer:
      "Contact Mithra TechNet through the website contact page, email info@mithratechnet.com or call +91 9059120655  to discuss your data center infrastructure and networking requirements.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Data Center Networking Services",
  serviceType: "Data Center Network Consulting",
  description:
    "Data center networking consulting, including network architecture, server connectivity, routing, switching, network security and infrastructure planning.",
  url: `${siteUrl}/services/data-center-networking`,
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

export default function DataCenterNetworkingPage() {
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
            <span className="text-white">Data Center Networking</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
                <Server size={17} />
                Enterprise Data Center Infrastructure
              </div>

              <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Data Center Networking Services in{" "}
                <span className="text-orange-400">Hyderabad</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
                Plan structured and scalable data center network
                infrastructure with Mithra TechNet. We help businesses
                evaluate network architecture, server connectivity, routing,
                switching, security and infrastructure requirements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Discuss Your Data Center Project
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
                    <Server
                      size={100}
                      strokeWidth={1.2}
                      className="text-orange-400"
                    />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/10 p-4">
                    <Network className="mb-2 text-orange-400" size={22} />
                    <p className="font-semibold">Connectivity</p>
                    <p className="mt-1 text-xs text-blue-200">
                      Network architecture
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/10 p-4">
                    <ShieldCheck className="mb-2 text-orange-400" size={22} />
                    <p className="font-semibold">Infrastructure</p>
                    <p className="mt-1 text-xs text-blue-200">
                      Security planning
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
              Data Center Infrastructure
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Build a Structured Data Center Network Architecture
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Data centers support important business applications, servers,
              storage platforms and digital services. Their network
              infrastructure must support communication between systems and
              provide suitable connectivity to users and external networks.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Network architecture plays an important role in organizing
              traffic, connecting infrastructure components and planning
              security boundaries. Routing, switching, segmentation and
              capacity requirements must work together.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet helps organizations evaluate data center network
              requirements and plan architecture aligned with their existing
              infrastructure, application needs and future growth.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Database size={30} />
            </div>

            <h3 className="text-2xl font-bold">
              Key Elements of Data Center Networking
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              A data center network should be planned around infrastructure
              connectivity, operational requirements and security.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Server and storage connectivity",
                "Network routing and switching",
                "VLAN and network segmentation planning",
                "Network security and access requirements",
                "Bandwidth and capacity considerations",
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
              Data Center Network Consulting Services
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the key network infrastructure areas considered when
              planning a data center environment.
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

      {/* Architecture */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Network Architecture
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Important Considerations in Data Center Network Design
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A suitable data center network design considers connectivity,
              traffic flow, security, capacity and infrastructure growth.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Server,
                title: "Server Connectivity",
                text: "Plan communication between physical servers, virtual machines, applications and connected systems.",
              },
              {
                icon: Network,
                title: "Network Topology",
                text: "Select a suitable network structure based on traffic requirements, infrastructure size and operational needs.",
              },
              {
                icon: Layers,
                title: "Network Segmentation",
                text: "Organize infrastructure into logical network segments based on application and security requirements.",
              },
              {
                icon: ShieldCheck,
                title: "Security Architecture",
                text: "Consider access control, firewall placement and security boundaries across connected infrastructure.",
              },
              {
                icon: Activity,
                title: "Bandwidth and Capacity",
                text: "Evaluate network traffic, bandwidth requirements and future capacity needs.",
              },
              {
                icon: Cable,
                title: "Redundancy Planning",
                text: "Consider network path resilience and infrastructure dependencies when planning availability requirements.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-7 transition hover:border-blue-300 hover:shadow-lg"
                >
                  <Icon size={28} className="mb-5 text-blue-700" />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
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
              Our Data Center Network Consulting Process
            </h2>

            <p className="mt-5 leading-7 text-blue-100">
              A structured approach to understanding your infrastructure and
              planning suitable network architecture.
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

      {/* Applications */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Business Applications
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Data Center Networking for Different Industries
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Different organizations have different data center networking
              needs depending on their applications, workloads and
              infrastructure requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Enterprise IT Infrastructure",
              "Cloud Service Environments",
              "Financial Organizations",
              "Healthcare Infrastructure",
              "Telecommunications",
              "Technology Companies",
              "Manufacturing Businesses",
              "Data Center Facilities",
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
            Local Data Center Consulting
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Data Center Networking Consulting in Hyderabad, Telangana
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mithra TechNet supports businesses looking for data center
            networking consulting in Hyderabad. We help organizations
            evaluate network infrastructure requirements, server connectivity,
            routing, switching and data center network architecture.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Whether you are planning a new server environment, reviewing
            existing data center connectivity or considering infrastructure
            expansion, our team can discuss your technical requirements and
            help plan a suitable network architecture.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Contact Mithra TechNet to discuss enterprise data center
            networking, network infrastructure planning and secure
            connectivity in Hyderabad and Telangana.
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
                title: "Routing & Switching",
                href: "/services/routing-switching",
              },
              {
                title: "Cloud & Hybrid Networking",
                href: "/services/cloud-hybrid-networking",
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
              Frequently Asked Questions About Data Center Networking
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
            <Server size={32} className="text-orange-400" />
          </div>

          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Planning Your Data Center Network Infrastructure?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Discuss your data center architecture, server connectivity,
            routing, switching and infrastructure requirements with Mithra
            TechNet.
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
