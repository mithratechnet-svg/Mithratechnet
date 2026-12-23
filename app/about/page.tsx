
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Network,
  Server,
  Cloud,
  CheckCircle2,
  Target,
  Lightbulb,
  Headset,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Mithratechnet | IT Infrastructure & Network Solutions",
  description:
    "Learn about Mithratechnet, an IT solutions company providing IT infrastructure consulting, enterprise networking, network security, cloud networking and managed IT support in Hyderabad.",
  keywords: [
    "About Mithratechnet",
    "IT infrastructure consulting Hyderabad",
    "network consulting company Hyderabad",
    "network security solutions",
    "enterprise network solutions",
    "IT solutions company Hyderabad",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/about",
  },
  openGraph: {
    title: "About Mithratechnet | IT Solutions & Cybersecurity",
    description:
      "Discover Mithratechnet's approach to IT infrastructure, enterprise networking and network security solutions.",
    url: "https://mithratechnet.com/about",
    siteName: "Mithratechnet",
    type: "website",
    images: [
      {
        url: "https://mithratechnet.com/images/about-it-infrastructure.jpg",
        width: 1200,
        height: 630,
        alt: "Mithratechnet IT infrastructure and enterprise networking",
      },
    ],
  },
};

const expertise = [
  "IT Infrastructure Consulting",
  "Enterprise Network Architecture",
  "Network Design & Implementation",
  "Network Security Solutions",
  "Cloud & Hybrid Networking",
  "Managed IT & Network Support",
];

const strengths = [
  {
    icon: Target,
    title: "Business-Focused Approach",
    description:
      "We understand your business requirements and focus on practical IT solutions aligned with your operational needs.",
  },
  {
    icon: ShieldCheck,
    title: "Security-Conscious Solutions",
    description:
      "We consider network security, access controls and infrastructure protection when planning technology solutions.",
  },
  {
    icon: Network,
    title: "Scalable Infrastructure",
    description:
      "We help businesses plan network environments that can adapt to changing requirements and future expansion.",
  },
  {
    icon: Headset,
    title: "Technical Support",
    description:
      "We support IT environments through technical assistance, troubleshooting and infrastructure maintenance.",
  },
];

const services = [
  {
    icon: Network,
    title: "Network Consulting & Architecture",
    description:
      "Plan enterprise network environments around connectivity, security and performance requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    description:
      "Explore firewall, VPN, access control and network segmentation solutions.",
  },
  {
    icon: Cloud,
    title: "Cloud & Hybrid Networking",
    description:
      "Connect cloud platforms and on-premises infrastructure through suitable networking solutions.",
  },
  {
    icon: Server,
    title: "Data Center Networking",
    description:
      "Plan and support data center connectivity, switching and infrastructure requirements.",
  },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Mithratechnet",
  url: "https://mithratechnet.com/about",
  description:
    "Learn about Mithratechnet and its IT infrastructure, enterprise networking and network security services.",
  mainEntity: {
    "@type": "Organization",
    name: "Mithratechnet",
    url: "https://mithratechnet.com",
    email: "info@mithratechnet.com",
    telephone: "+91 9059120655 ",
    description:
      "IT solutions and cybersecurity services including IT infrastructure consulting, network architecture, network security and managed IT support.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Sai Pradeepika Residency, Plot 98, 99, Flat 302, Sri Balaji Nagar Colony, Street No. 5, Puppalaguda - Manikonda",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500089",
      addressCountry: "IN",
    },
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1D38] py-20 sm:py-24 lg:py-28">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-2 text-sm text-blue-200">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#F07813]">About Us</span>
            </div>

            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              About Mithratechnet
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              IT Solutions & Network Infrastructure for
              <span className="text-[#F07813]"> Modern Businesses</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Discover Mithratechnet's approach to IT infrastructure
              consulting, enterprise networking, network security and
              technology solutions that support business operations.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                Explore Our Services
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
              <Image
                src="/images/about-it-infrastructure.png"
                alt="Enterprise IT infrastructure and network equipment"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-[#F07813] p-5 text-white shadow-xl sm:-right-5">
              <Network size={35} />
              <p className="mt-2 text-sm font-bold">
                IT & Network Solutions
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102B59] sm:text-4xl">
              Your Technology Partner for IT Infrastructure and Networking
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Mithratechnet is an IT solutions and cybersecurity brand
              focused on IT infrastructure consulting, network architecture,
              network implementation and network security services.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              We understand that dependable technology infrastructure is
              important for modern businesses. Our approach focuses on
              understanding each environment and identifying practical
              solutions for connectivity, security and infrastructure needs.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {expertise.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#F07813]"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
              Our Purpose
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              Our Mission & Vision
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Our focus is on helping businesses make informed technology
              decisions and build dependable IT environments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59]">
                <Target size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#102B59]">
                Our Mission
              </h3>
              <p className="mt-4 leading-8 text-slate-600">
                To provide practical IT infrastructure, networking and
                security solutions that address business technology
                requirements and support reliable operations.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F07813]">
                <Lightbulb size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#102B59]">
                Our Vision
              </h3>
              <p className="mt-4 leading-8 text-slate-600">
                To contribute to a connected business environment where
                organizations can use secure, scalable and dependable
                technology infrastructure.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
              Why Mithratechnet
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
              A Practical Approach to Business Technology
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              We focus on understanding your infrastructure and aligning
              technology solutions with your business requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B59] text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#102B59]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
                What We Do
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#102B59] sm:text-4xl">
                Our IT Infrastructure Capabilities
              </h2>
              <p className="mt-4 leading-8 text-slate-600">
                Explore our core areas of IT infrastructure and enterprise
                networking services.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#F07813] hover:text-[#102B59]"
            >
              View All Services
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <Icon size={28} className="text-[#F07813]" />
                  <h3 className="mt-5 text-lg font-bold text-[#102B59]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#F07813]">
              <Building2 size={25} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102B59]">
                Based in Hyderabad, Telangana
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                Sai Pradeepika Residency, Plot 98, 99, Flat 302,
                Sri Balaji Nagar Colony, Street No. 5,
                Puppalaguda - Manikonda, Hyderabad, Telangana 500089.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#102B59] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#F07813]"
          >
            Contact Mithratechnet
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0B1D38] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Let's Discuss Your IT Infrastructure Requirements
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100/80">
            Connect with Mithratechnet to discuss enterprise networking,
            IT infrastructure consulting and network security solutions.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </Link>
            <a
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Call +91 9059120655 
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
