
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Server,
  Network,
  ShieldCheck,
  Wifi,
  Laptop,
  Cable,
  HardDrive,
  ShoppingCart,
  ClipboardCheck,
  Settings,
  Building2,
  Headphones,
  Boxes,
} from "lucide-react";

const siteUrl = "https://mithratechnet.com";
const pageUrl = `${siteUrl}/services/it-network-procurement`;

export const metadata: Metadata = {
  title:
    "IT & Network Procurement Services in Hyderabad | Mithra TechNet",
  description:
    "Looking for IT and network procurement services in Hyderabad? Mithra TechNet helps businesses plan, select and source networking equipment, IT hardware and infrastructure solutions based on project requirements.",
  keywords: [
    "IT procurement services in Hyderabad",
    "network equipment procurement Hyderabad",
    "IT hardware procurement",
    "network hardware suppliers Hyderabad",
    "IT infrastructure procurement",
    "enterprise network equipment",
    "router and switch procurement",
    "server procurement services",
    "business IT equipment procurement",
    "networking products procurement",
    "IT procurement consulting Hyderabad",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "IT & Network Procurement Services in Hyderabad | Mithra TechNet",
    description:
      "Plan and source IT hardware, networking equipment and infrastructure solutions with Mithra TechNet.",
    url: pageUrl,
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const procurementServices = [
  {
    icon: Network,
    title: "Network Equipment Procurement",
    description:
      "Plan procurement requirements for routers, switches, firewalls and other networking equipment based on your network architecture.",
  },
  {
    icon: Server,
    title: "Server & Data Center Hardware",
    description:
      "Identify suitable server hardware, storage systems and data center infrastructure components for business workloads.",
  },
  {
    icon: Laptop,
    title: "IT Hardware Procurement",
    description:
      "Plan requirements for business desktops, laptops, workstations and other end-user computing equipment.",
  },
  {
    icon: ShieldCheck,
    title: "Network Security Products",
    description:
      "Review requirements for firewalls, network security appliances and related infrastructure protection solutions.",
  },
  {
    icon: Wifi,
    title: "Wireless & Wi-Fi Equipment",
    description:
      "Identify wireless access points, controllers and related equipment based on coverage and connectivity requirements.",
  },
  {
    icon: Cable,
    title: "Structured Cabling & Accessories",
    description:
      "Plan requirements for structured cabling, fiber connectivity, patch panels, racks and network accessories.",
  },
];

const equipmentCategories = [
  {
    icon: Network,
    title: "Routers & Switches",
    description:
      "Enterprise routers, access switches, core switches and distribution switches.",
  },
  {
    icon: ShieldCheck,
    title: "Firewalls & Security",
    description:
      "Network firewalls, security appliances and infrastructure protection equipment.",
  },
  {
    icon: Server,
    title: "Servers & Storage",
    description:
      "Rack servers, tower servers, storage systems and supporting hardware.",
  },
  {
    icon: Wifi,
    title: "Wireless Networking",
    description:
      "Wireless access points, Wi-Fi controllers and wireless connectivity equipment.",
  },
  {
    icon: Laptop,
    title: "Computers & Workstations",
    description:
      "Business laptops, desktops, workstations and computing accessories.",
  },
  {
    icon: HardDrive,
    title: "Network Accessories",
    description:
      "Cables, transceivers, racks, patch panels and connectivity accessories.",
  },
];

const procurementSteps = [
  {
    number: "01",
    title: "Requirement Assessment",
    description:
      "Understand your business objectives, infrastructure requirements, technical specifications and budget expectations.",
  },
  {
    number: "02",
    title: "Technical Evaluation",
    description:
      "Review product specifications, compatibility, capacity and suitability for your existing environment.",
  },
  {
    number: "03",
    title: "Product Selection",
    description:
      "Identify suitable equipment options based on technical needs, availability and procurement priorities.",
  },
  {
    number: "04",
    title: "Quotation & Procurement Planning",
    description:
      "Review available quotations, product details, delivery expectations and commercial requirements.",
  },
  {
    number: "05",
    title: "Delivery & Deployment Coordination",
    description:
      "Coordinate agreed delivery and, where included in the project scope, installation or implementation activities.",
  },
];

const faqs = [
  {
    question: "What are IT and network procurement services?",
    answer:
      "IT and network procurement services help businesses identify, evaluate and source technology products such as routers, switches, servers, firewalls, computers, wireless equipment and network accessories.",
  },
  {
    question: "What types of networking equipment can be procured?",
    answer:
      "Procurement requirements may include routers, switches, firewalls, wireless access points, network controllers, transceivers, structured cabling, racks and other network infrastructure components.",
  },
  {
    question: "Do you help businesses select the right IT hardware?",
    answer:
      "Yes. Technical requirements, compatibility, infrastructure capacity and business objectives can be reviewed to help identify suitable IT hardware and networking equipment.",
  },
  {
    question: "Do you provide IT procurement services in Hyderabad?",
    answer:
      "Mithra TechNet is based in Hyderabad and can discuss IT hardware and network equipment procurement requirements for businesses in Hyderabad and other locations, subject to project scope and product availability.",
  },
  {
    question: "Can you help with bulk IT equipment requirements?",
    answer:
      "Bulk procurement requirements can be discussed based on equipment specifications, quantities, delivery locations, availability and commercial terms.",
  },
  {
    question: "Do you provide installation along with procurement?",
    answer:
      "Installation and configuration can be discussed separately as part of the overall project scope. The exact services depend on equipment requirements and the agreed engagement.",
  },
  {
    question: "How can I request an IT procurement quotation?",
    answer:
      "Contact Mithra TechNet with your equipment list, technical specifications, quantities and delivery location. Our team can review your requirements and discuss suitable procurement options.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT & Network Procurement Services",
  serviceType: "IT Hardware and Network Equipment Procurement Consulting",
  description:
    "IT hardware and network equipment procurement planning, technical evaluation and sourcing assistance for business infrastructure requirements.",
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

export default function ITNetworkProcurementPage() {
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
              <Link href="/services" className="transition hover:text-white">
                Services
              </Link>
              <span>/</span>
              <span className="text-white">IT & Network Procurement</span>
            </div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
              <ShoppingCart size={16} />
              IT Hardware & Network Equipment
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              IT & Network Procurement Services in{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Hyderabad
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Find the right technology for your business infrastructure.
              Mithra TechNet helps organizations assess technical
              requirements, evaluate IT hardware and plan network equipment
              procurement for reliable and scalable business environments.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Request a Procurement Consultation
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
                "IT Hardware",
                "Network Equipment",
                "Technical Evaluation",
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
              IT Procurement Consulting
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B1D38] md:text-4xl">
              Make Better Technology Procurement Decisions
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Choosing IT hardware and network equipment requires more than
              comparing product prices. Businesses need to consider
              performance, compatibility, scalability, security and
              long-term infrastructure requirements.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet helps organizations understand their technology
              requirements and evaluate suitable procurement options. Our
              approach focuses on technical suitability and alignment with
              your existing network and IT environment.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-orange-600"
            >
              Discuss Your Procurement Requirements
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 p-8 md:p-10">
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-xl shadow-blue-900/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Procurement Planning
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0B1D38]">
                    Technology Requirements
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <ClipboardCheck size={26} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {[
                  "Technical Specifications",
                  "Equipment Compatibility",
                  "Performance Requirements",
                  "Budget Considerations",
                  "Product Availability",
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

      {/* Procurement Services */}
      <section className="bg-slate-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Our IT & Network Procurement Services
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Procurement planning and technical evaluation for business
              networking, computing and IT infrastructure requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {procurementServices.map((service) => {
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

      {/* Equipment Categories */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Equipment Categories
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              IT Hardware & Network Equipment We Help You Evaluate
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Select technology based on your business requirements,
              infrastructure design and expected workloads.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipmentCategories.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0B1D38]">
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

      {/* Procurement Considerations */}
      <section className="bg-blue-50/70 px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Smart Procurement Planning
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              What Should You Consider Before Buying IT Equipment?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              The right procurement decision should support your current
              infrastructure while allowing room for future business growth.
              Evaluating technical and commercial requirements before
              purchasing can help avoid compatibility and capacity problems.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Hardware specifications and performance",
                "Compatibility with existing infrastructure",
                "Network capacity and scalability",
                "Security and support requirements",
                "Warranty and product lifecycle",
                "Budget and product availability",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-blue-600"
                    size={20}
                  />
                  <span className="text-sm leading-6 text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0B1D38] p-8 text-white md:p-10">
            <div className="mb-7 inline-flex rounded-xl bg-blue-400/10 p-4 text-cyan-300">
              <Boxes size={30} />
            </div>

            <h3 className="text-2xl font-bold">
              Procurement Aligned With Your Infrastructure
            </h3>

            <p className="mt-5 leading-8 text-slate-300">
              Hardware should work as part of a complete technology
              environment. Our consulting approach considers network
              architecture, infrastructure requirements and business
              objectives before recommending equipment options.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Requirement-based equipment selection",
                "Technical specification evaluation",
                "Infrastructure compatibility review",
                "Procurement planning support",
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
          </div>
        </div>
      </section>

      {/* Procurement Process */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Approach
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Our IT Procurement Process
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A structured process to understand requirements, evaluate
              equipment and plan suitable procurement options.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {procurementSteps.map((step) => (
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
                IT Procurement for Different Business Environments
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Organizations across different industries need dependable
                IT hardware and network infrastructure. Procurement
                requirements should match the size, operational needs and
                technology environment of each business.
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
                "Data Centers",
                "Multi-Location Businesses",
              ].map((industry) => (
                <div
                  key={industry}
                  className="flex min-h-20 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <Building2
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
            IT & Network Procurement Services in Hyderabad
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mithra TechNet supports businesses in Hyderabad with IT
            infrastructure procurement planning and network equipment
            evaluation. From routers, switches and firewalls to servers,
            wireless equipment and business computing hardware, selecting
            suitable technology is important for building a reliable IT
            environment.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            We help organizations review technical requirements, compare
            equipment specifications and identify procurement options
            aligned with their infrastructure needs. Businesses in Hyderabad
            and across India can contact Mithra TechNet to discuss IT
            hardware and network equipment requirements.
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
                title: "Network Security",
                href: "/services/network-security",
              },
              {
                title: "Routing & Switching",
                href: "/services/routing-switching",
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
                title: "Network Monitoring & Optimization",
                href: "/services/network-monitoring-optimization",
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
            <ShoppingCart size={32} />
          </div>

          <h2 className="mt-7 text-3xl font-bold text-white md:text-5xl">
            Planning Your Next IT Infrastructure Purchase?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Talk to Mithra TechNet about your IT hardware, networking
            equipment and infrastructure procurement requirements. Get
            support with technical evaluation and procurement planning
            aligned with your business needs.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Request a Consultation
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