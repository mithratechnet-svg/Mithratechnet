
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cpu,
  Factory,
  GraduationCap,
  Hotel,
  Landmark,
  Monitor,
  Hospital,
  ShieldCheck,
  Network,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Clients & Industries We Serve | Mithra TechNet",
  description:
    "Explore the industries Mithra TechNet supports with IT infrastructure consulting, network solutions, connectivity, security and technology services in Hyderabad, India.",
  keywords: [
    "Mithra TechNet clients",
    "IT infrastructure clients Hyderabad",
    "network solutions for businesses",
    "IT solutions for manufacturing companies",
    "BFSI network solutions",
    "education IT infrastructure",
    "hospital network solutions",
    "enterprise networking Hyderabad",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/clients",
  },
  openGraph: {
    title: "Our Clients & Industries We Serve | Mithra TechNet",
    description:
      "IT and network infrastructure solutions for organizations across multiple industries.",
    url: "https://mithratechnet.com/clients",
    type: "website",
  },
};

const industries = [
  {
    name: "IT & Technology",
    description:
      "Network infrastructure, enterprise connectivity and IT support solutions for technology organizations.",
    icon: Monitor,
    image: "/images/clients/it.svg",
  },
  {
    name: "OEMs",
    description:
      "Technology infrastructure and network solutions for original equipment manufacturers.",
    icon: Cpu,
    image: "/images/clients/oem.svg",
  },
  {
    name: "Manufacturing",
    description:
      "Reliable connectivity and infrastructure planning for manufacturing and industrial environments.",
    icon: Factory,
    image: "/images/clients/manufacturing.svg",
  },
  {
    name: "Education",
    description:
      "Network connectivity and IT infrastructure solutions for schools, colleges and universities.",
    icon: GraduationCap,
    image: "/images/clients/education.svg",
  },
  {
    name: "Hotels & Hospitality",
    description:
      "Wireless connectivity and network infrastructure for hotels and hospitality businesses.",
    icon: Hotel,
    image: "/images/clients/hotels.svg",
  },
  {
    name: "BFSI",
    description:
      "Network infrastructure and security-focused technology solutions for banking and financial environments.",
    icon: Landmark,
    image: "/images/clients/bfsi.svg",
  },
  {
    name: "Hospitals & Healthcare",
    description:
      "Connectivity and IT infrastructure solutions for hospitals, clinics and healthcare facilities.",
    icon: Hospital,
    image: "/images/clients/hospitals.svg",
  },
  {
    name: "Construction",
    description:
      "IT and network infrastructure planning for construction and infrastructure projects.",
    icon: Building2,
    image: "/images/clients/construction.svg",
  },
  {
    name: "Government",
    description:
      "Technology infrastructure and network consulting for public-sector environments.",
    icon: ShieldCheck,
    image: "/images/clients/government.svg",
  },
];

const services = [
  "Infrastructure Consulting",
  "Network Consulting & Architecture",
  "Network Design & Implementation",
  "SD-WAN Solutions",
  "Cloud & Hybrid Networking",
  "Network Security",
  "Wireless & Wi-Fi Solutions",
  "Data Center Networking",
  "Managed IT & Network Support",
];

export default function ClientsPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1D38] py-24 sm:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              <Building2 size={16} />
              Clients & Industries
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Supporting Businesses Across
              <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Diverse Industries
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Mithra TechNet provides IT infrastructure consulting, enterprise
              networking, connectivity and technology solutions designed around
              the requirements of different business environments.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
              >
                Work With Us <ArrowRight size={18} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Area */}
     {/* Technology Platforms & Vendors */}
<section className="border-b border-gray-100 bg-gray-50 py-16">
  <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
    <div className="mx-auto max-w-3xl text-center">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
        Technology Ecosystem
      </span>

      <h2 className="mt-3 text-3xl font-bold text-[#0B1D38]">
        Technology Platforms & Vendors
      </h2>

      <p className="mt-4 leading-7 text-gray-600">
        We consider established networking, cybersecurity, cloud and IT
        infrastructure technologies when evaluating solutions for business
        requirements.
      </p>
    </div>

    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {[
        "Cisco",
        "HPE Aruba Networking",
        "Juniper Networks",
        "Fortinet",
        "Palo Alto Networks",
        "Microsoft",
        "Amazon Web Services",
        "Dell Technologies",
        "Lenovo",
        "Ubiquiti",
      ].map((brand) => (
        <div
          key={brand}
          className="flex min-h-24 items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-6 text-center transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
        >
          <span className="text-base font-bold tracking-tight text-[#0B1D38]">
            {brand}
          </span>
        </div>
      ))}
    </div>

    <p className="mt-6 text-center text-xs leading-6 text-gray-500">
      Brand names are the property of their respective owners. Their
      inclusion does not imply an official partnership, certification
      or endorsement.
    </p>
  </div>
</section>

      {/* Industries */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Industries We Serve
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#0B1D38] sm:text-4xl">
              Technology Solutions for Different Business Sectors
            </h2>
            <p className="mt-5 leading-7 text-gray-600">
              Every industry has different infrastructure, connectivity and
              security requirements. We help organizations evaluate and plan
              technology solutions around their operational needs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.name}
                  className="group rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={32} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#0B1D38]">
                    {industry.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {industry.description}
                  </p>

                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Capabilities
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B1D38] sm:text-4xl">
              Technology Expertise to Support Your Business
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              From infrastructure planning to enterprise network consulting,
              Mithra TechNet helps businesses assess their technology
              requirements and identify suitable solutions.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-blue-600"
                />
                <span className="text-sm font-medium text-gray-700">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0B1D38] to-[#123B70] px-7 py-14 text-center sm:px-14">
            <Network className="mx-auto text-cyan-300" size={42} />

            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
              Let's Build a Stronger Technology Foundation
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100/80">
              Tell us about your organization's IT and network infrastructure
              requirements. Our team can discuss suitable solutions for your
              business.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-lg bg-blue-500 px-7 py-4 font-semibold text-white transition hover:bg-blue-400"
              >
                Contact Our Team
              </Link>

              <a
                href="tel:+919059120655 "
                className="rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Call +91 9059120655 
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
