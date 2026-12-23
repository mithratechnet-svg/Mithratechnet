
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Wifi,
  Router,
  Network,
  ShieldCheck,
  Building2,
  Signal,
  Radio,
  Settings,
  CheckCircle2,
  Lock,
  Phone,
  Mail,
  Cable,
} from "lucide-react";

const siteUrl = "https://www.mithratechnet.com";

export const metadata: Metadata = {
  title: "Wireless & Wi-Fi Solutions in Hyderabad | Mithra TechNet",
  description:
    "Mithra TechNet provides wireless network consulting in Hyderabad, including enterprise Wi-Fi planning, wireless network design, access point planning, coverage optimization and secure connectivity.",
  keywords: [
    "wireless solutions in Hyderabad",
    "Wi-Fi solutions in Hyderabad",
    "enterprise Wi-Fi solutions",
    "wireless network consulting",
    "business Wi-Fi network setup",
    "Wi-Fi network design",
    "wireless network planning",
    "Wi-Fi access point planning",
    "enterprise wireless networking",
    "office Wi-Fi solutions",
    "wireless network optimization",
    "secure Wi-Fi network architecture",
  ],
  alternates: {
    canonical: `${siteUrl}/services/wireless-wifi-solutions`,
  },
  openGraph: {
    title: "Wireless & Wi-Fi Solutions in Hyderabad | Mithra TechNet",
    description:
      "Plan reliable business wireless connectivity with enterprise Wi-Fi architecture, access point planning and secure wireless network consulting.",
    url: `${siteUrl}/services/wireless-wifi-solutions`,
    siteName: "Mithra TechNet",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Wifi,
    title: "Enterprise Wi-Fi Network Design",
    description:
      "Plan wireless network architecture for offices, commercial environments and enterprise locations based on user density and connectivity requirements.",
  },
  {
    icon: Signal,
    title: "Wireless Coverage Planning",
    description:
      "Evaluate building layouts, usage areas and wireless coverage requirements to support consistent connectivity throughout your premises.",
  },
  {
    icon: Router,
    title: "Access Point Planning",
    description:
      "Determine access point placement considerations based on coverage, capacity, building structure and the number of connected devices.",
  },
  {
    icon: ShieldCheck,
    title: "Wireless Network Security",
    description:
      "Consider wireless authentication, access control, encryption and network segmentation requirements for business Wi-Fi environments.",
  },
  {
    icon: Network,
    title: "Wireless LAN Architecture",
    description:
      "Plan wireless LAN connectivity and its integration with existing wired networks, business systems and enterprise infrastructure.",
  },
  {
    icon: Settings,
    title: "Wi-Fi Performance Planning",
    description:
      "Review wireless network requirements, device density and interference considerations to identify opportunities for better network performance.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Requirements",
    description:
      "Review your building layout, business operations, user density, connected devices and wireless connectivity needs.",
  },
  {
    number: "02",
    title: "Assess Wireless Coverage",
    description:
      "Consider coverage areas, physical obstacles, wireless interference and the locations requiring reliable connectivity.",
  },
  {
    number: "03",
    title: "Design the Wi-Fi Architecture",
    description:
      "Plan access point placement, wireless network structure, security requirements and integration with your existing network.",
  },
  {
    number: "04",
    title: "Review and Optimize",
    description:
      "Evaluate the proposed design against coverage, capacity, security and future expansion requirements.",
  },
];

const faqs = [
  {
    question: "What are wireless and Wi-Fi solutions?",
    answer:
      "Wireless and Wi-Fi solutions involve planning and designing networks that allow computers, mobile devices, business systems and other equipment to connect without physical network cables. They include wireless network architecture, access point planning, coverage and security.",
  },
  {
    question: "What is an enterprise Wi-Fi network?",
    answer:
      "An enterprise Wi-Fi network is a wireless infrastructure designed for business environments. It considers multiple users, connected devices, access control, network coverage, capacity and centralized network management requirements.",
  },
  {
    question: "How many Wi-Fi access points does my office need?",
    answer:
      "The number of access points depends on building size, wall materials, layout, user density, device count, interference and required coverage. A site assessment or suitable wireless planning exercise helps determine the requirements.",
  },
  {
    question: "How can I improve Wi-Fi coverage in my office?",
    answer:
      "Wi-Fi coverage can be improved by reviewing access point locations, reducing interference, considering building obstacles, selecting suitable wireless equipment and planning network capacity according to user requirements.",
  },
  {
    question: "Can business Wi-Fi networks be secured?",
    answer:
      "Yes. Business Wi-Fi security planning can include appropriate authentication, encryption, guest network separation, access policies and network segmentation based on organizational requirements.",
  },
  {
    question: "Does Mithra TechNet provide Wi-Fi consulting in Hyderabad?",
    answer:
      "Mithra TechNet provides network infrastructure and wireless network consulting for businesses in Hyderabad. Contact the team to discuss your office Wi-Fi, enterprise wireless architecture and connectivity requirements.",
  },
  {
    question: "Can Wi-Fi connect with an existing wired network?",
    answer:
      "Yes. Wireless LAN infrastructure can be designed to integrate with an existing wired LAN. The design should consider network capacity, VLANs, security policies and connectivity requirements.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Wireless and Wi-Fi Solutions",
  serviceType: "Wireless Network and Enterprise Wi-Fi Consulting",
  description:
    "Wireless network consulting and planning, including enterprise Wi-Fi design, wireless coverage planning, access point planning and secure wireless connectivity.",
  url: `${siteUrl}/services/wireless-wifi-solutions`,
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

export default function WirelessWifiSolutionsPage() {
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
            <span className="text-white">Wireless & Wi-Fi Solutions</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
                <Wifi size={17} />
                Enterprise Wireless Connectivity
              </div>

              <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Wireless & Wi-Fi Solutions in{" "}
                <span className="text-orange-400">Hyderabad</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
                Plan reliable business wireless connectivity with enterprise
                Wi-Fi architecture, wireless network design and access point
                planning. Mithra TechNet helps organizations evaluate Wi-Fi
                coverage, network capacity, security and connectivity
                requirements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Discuss Your Wi-Fi Requirements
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
                    <Wifi
                      size={100}
                      strokeWidth={1.2}
                      className="text-orange-400"
                    />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/10 p-4">
                    <Radio className="mb-2 text-orange-400" size={22} />
                    <p className="font-semibold">Wireless Coverage</p>
                    <p className="mt-1 text-xs text-blue-200">
                      Wi-Fi planning
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/10 p-4">
                    <ShieldCheck className="mb-2 text-orange-400" size={22} />
                    <p className="font-semibold">Secure Wi-Fi</p>
                    <p className="mt-1 text-xs text-blue-200">
                      Access protection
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
              Business Wireless Networking
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Enterprise Wi-Fi Network Design for Modern Businesses
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Wireless connectivity is an important part of modern business
              infrastructure. Employees, visitors, mobile devices and business
              applications depend on reliable Wi-Fi access across offices and
              commercial environments.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              An effective wireless network requires more than installing
              access points. Building layout, user density, wireless
              interference, network capacity and security policies all
              influence the overall design.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet helps organizations plan wireless LAN
              architecture and evaluate Wi-Fi requirements to support
              structured, scalable business connectivity.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Wifi size={30} />
            </div>

            <h3 className="text-2xl font-bold">
              What Goes Into a Business Wi-Fi Network?
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              A well-planned wireless network considers the physical
              environment, connected devices and business security
              requirements.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Office layout and coverage requirements",
                "Wireless access point placement",
                "User density and device capacity",
                "Wireless security and access control",
                "Integration with existing wired networks",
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
              Wireless Network and Wi-Fi Consulting Services
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the key areas considered when planning business Wi-Fi
              infrastructure and enterprise wireless connectivity.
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

      {/* Wi-Fi Planning Factors */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Wireless Network Planning
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Important Factors in Enterprise Wi-Fi Design
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Wireless network performance depends on several technical and
              environmental factors. These should be considered before
              selecting equipment or deciding access point locations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Building2,
                title: "Building Layout",
                text: "Walls, floors, room layouts and physical obstacles can affect wireless signal coverage.",
              },
              {
                icon: Signal,
                title: "Coverage Requirements",
                text: "Identify the areas where employees, visitors and devices need wireless connectivity.",
              },
              {
                icon: Network,
                title: "Device Capacity",
                text: "Consider the number of connected devices and expected network usage.",
              },
              {
                icon: Radio,
                title: "Wireless Interference",
                text: "Review nearby wireless networks and potential sources of radio-frequency interference.",
              },
              {
                icon: Lock,
                title: "Network Security",
                text: "Plan authentication, access control and separation of guest and internal network traffic.",
              },
              {
                icon: Cable,
                title: "Wired Network Integration",
                text: "Consider switching infrastructure, cabling and uplink requirements for wireless access points.",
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
              Our Wireless Network Planning Process
            </h2>

            <p className="mt-5 leading-7 text-blue-100">
              A structured process to understand your wireless requirements
              and plan a suitable Wi-Fi architecture.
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

      {/* Business Environments */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-[#F07813]">
              Business Applications
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Wi-Fi Solutions for Different Business Environments
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Wireless infrastructure planning can support different
              workplaces, commercial facilities and enterprise environments.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Corporate Offices",
              "IT and Technology Companies",
              "Educational Institutions",
              "Healthcare Facilities",
              "Hotels and Hospitality",
              "Retail and Commercial Spaces",
              "Warehouses",
              "Multi-Floor Buildings",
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
            Local Wireless Network Consulting
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Wireless and Wi-Fi Solutions in Hyderabad, Telangana
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mithra TechNet supports businesses looking for wireless network
            consulting and enterprise Wi-Fi solutions in Hyderabad. We help
            organizations evaluate wireless infrastructure requirements,
            office Wi-Fi coverage, access point planning and secure network
            connectivity.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Whether you are setting up Wi-Fi for a new office, improving
            wireless coverage across multiple floors or reviewing an existing
            enterprise wireless network, our team can discuss your
            requirements and help plan a suitable network architecture.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Contact Mithra TechNet to discuss business Wi-Fi network planning,
            wireless LAN architecture and enterprise connectivity in
            Hyderabad and Telangana.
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
                title: "Routing & Switching",
                href: "/services/routing-switching",
              },
              {
                title: "Network Security",
                href: "/services/network-security",
              },
              {
                title: "Network Monitoring & Optimization",
                href: "/services/network-monitoring-optimization",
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
              Frequently Asked Questions About Wireless and Wi-Fi Solutions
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
            <Wifi size={32} className="text-orange-400" />
          </div>

          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Planning a Business Wi-Fi Network?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Discuss your wireless coverage, enterprise Wi-Fi, access point
            planning and network connectivity requirements with Mithra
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
