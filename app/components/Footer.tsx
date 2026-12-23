
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  Download,
  FileText,
} from "lucide-react";
import { services } from "../data/services";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Industries", href: "/industries" },
  { name: "Procurement", href: "/procurement" },
  { name: "Support", href: "/support" },
  { name: "Clients", href: "/clients" },
  { name: "Contact Us", href: "/contact" },
];

const phoneNumber = "+919390627367";
const displayPhone = "+91 9390627367";
const companyProfile =
  "/documents/Mithratechnet_Company_Profile.pdf";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0B1D38] text-white">

      {/* CTA SECTION */}
      <section className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14 lg:py-16">

          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#F07813]">
              Let's Work Together
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Build a Smarter
              <span className="text-[#F07813]">
                {" "}IT Infrastructure.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Connect with our team for professional network,
              infrastructure and cybersecurity solutions.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 rounded-md bg-[#142F60] px-6 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F07813]"
          >
            Talk to an Expert
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>
      </section>

      {/* FOOTER CONTENT */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-12 lg:px-14 lg:py-16">

        {/* BRAND */}
        <div>
          <Link
            href="/"
            className="inline-block rounded-lg bg-white p-2"
            aria-label="Mithra TechNet homepage"
          >
            <Image
              src="/images/mithratechnet-logo.png"
              alt="Mithra TechNet - IT Solutions and Cybersecurity"
              width={270}
              height={85}
              className="h-12 w-auto object-contain"
            />
          </Link>

          <p className="mt-6 text-sm leading-7 text-slate-300">
            Your technology partner for IT infrastructure,
            network architecture, cybersecurity and managed
            network support.
          </p>

          <a
            href={`https://wa.me/${phoneNumber.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Mithra TechNet on WhatsApp"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#25D366]/10 px-4 py-3 text-sm font-semibold text-[#25D366] transition hover:bg-[#25D366] hover:text-white"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>

          {/* COMPANY PROFILE */}
          <a
            href={companyProfile}
            download
            className="mt-3 flex w-fit items-center gap-2 rounded-md border border-white/20 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-[#F07813] hover:text-[#F07813]"
          >
            <FileText size={17} />
            Company Profile
            <Download size={15} />
          </a>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Quick Links
          </h3>

          <ul className="space-y-3">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center gap-2 text-sm text-slate-300 transition hover:translate-x-1 hover:text-[#F07813]"
                >
                  <ArrowUpRight
                    size={14}
                    className="text-[#F07813]"
                  />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Our Services
          </h3>

          <ul className="space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-start gap-2 text-sm leading-6 text-slate-300 transition hover:translate-x-1 hover:text-[#F07813]"
                >
                  <ArrowUpRight
                    size={14}
                    className="mt-1 shrink-0 text-[#F07813]"
                  />
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/services"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F07813] transition hover:text-white"
          >
            View All Services
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Get In Touch
          </h3>

          <div className="space-y-6">

            {/* PHONE */}
            <a
              href={`tel:${phoneNumber}`}
              className="group flex items-start gap-3"
            >
              <Phone
                size={19}
                className="mt-1 shrink-0 text-[#F07813]"
              />
              <div>
                <p className="mb-1 text-xs text-slate-400">
                  Phone
                </p>
                <p className="text-sm font-semibold transition group-hover:text-[#F07813]">
                  {displayPhone}
                </p>
              </div>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:info@mithratechnet.com"
              className="group flex items-start gap-3"
            >
              <Mail
                size={19}
                className="mt-1 shrink-0 text-[#F07813]"
              />
              <div className="min-w-0">
                <p className="mb-1 text-xs text-slate-400">
                  Email
                </p>
                <p className="break-all text-sm font-semibold transition group-hover:text-[#F07813]">
                  info@mithratechnet.com
                </p>
              </div>
            </a>

            {/* ADDRESS */}
            <div className="flex items-start gap-3">
              <MapPin
                size={20}
                className="mt-1 shrink-0 text-[#F07813]"
              />
              <div>
                <p className="mb-1 text-xs text-slate-400">
                  Office Address
                </p>
                <p className="text-sm leading-7 text-slate-300">
                  Sai Pradeepika Residency, Plot 98, 99,
                  Flat 302, Sri Balaji Nagar Colony,
                  Street No. 5, Puppalaguda - Manikonda,
                  Rangareddy Dist, Hyderabad - 500089.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-8 md:flex-row lg:px-14">

          <p className="text-xs leading-6 text-slate-400">
            © {new Date().getFullYear()} Mithra TechNet. All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-slate-400">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#F07813]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition hover:text-[#F07813]"
            >
              Terms &amp; Conditions
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}
