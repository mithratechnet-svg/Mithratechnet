
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Phone,
  Mail,
  Server,
  Network,
  Cable,
  GitBranch,
  Cloud,
  ShieldCheck,
  Router,
  Wifi,
  Database,
  Activity,
  Headset,
  ShoppingCart,
  Download,
  FileText,
} from "lucide-react";

import { services } from "../data/services";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Industries", href: "/industries" },
  { name: "Procurement", href: "/procurement" },
  { name: "Support", href: "/support" },
  { name: "Clients", href: "/clients" },
  { name: "Contact", href: "/contact" },
];

const serviceIcons = [
  Server,
  Network,
  Cable,
  GitBranch,
  Cloud,
  ShieldCheck,
  Router,
  Wifi,
  Database,
  Activity,
  Headset,
  ShoppingCart,
];

const phoneNumber = "+919390627367";
const displayPhone = "+91 9390627367";
const companyProfile =
  "/documents/Mithratechnet_Company_Profile.pdf";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const closeMenu = () => {
    setMobileOpen(false);
    setServiceOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white">

      {/* TOP BAR */}
      <div className="hidden bg-[#102B59] text-white sm:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2.5 lg:px-10 xl:px-14">

          <div className="flex items-center gap-6 text-xs">
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-2 transition hover:text-[#F07813]"
            >
              <Phone size={14} />
              {displayPhone}
            </a>

            <a
              href="mailto:info@mithratechnet.com"
              className="flex items-center gap-2 transition hover:text-[#F07813]"
            >
              <Mail size={14} />
              info@mithratechnet.com
            </a>
          </div>

          <span className="text-xs text-slate-200">
            IT Infrastructure | Network Solutions | Cybersecurity
          </span>

        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <nav
        aria-label="Main navigation"
        className="border-b border-slate-100 bg-white"
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-7 lg:h-[88px] lg:px-10 xl:px-14">

          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="shrink-0"
            aria-label="Mithra TechNet Home"
          >
            <Image
              src="/images/mithratechnet-logo.png"
              alt="Mithra TechNet - IT Infrastructure and Network Solutions"
              width={300}
              height={90}
              priority
              className="h-11 w-auto object-contain sm:h-12 lg:h-14"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-3 xl:flex 2xl:gap-5">

            {/* HOME AND ABOUT */}
            {links.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-semibold text-slate-700 transition hover:text-[#F07813] 2xl:text-sm"
              >
                {item.name}
              </Link>
            ))}

            {/* SERVICES DROPDOWN */}
            <div
              className="relative py-7"
              onMouseEnter={() => setServiceOpen(true)}
              onMouseLeave={() => setServiceOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServiceOpen((prev) => !prev)}
                aria-expanded={serviceOpen}
                aria-haspopup="true"
                className="flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-slate-700 transition hover:text-[#F07813] 2xl:text-sm"
              >
                Services
                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    serviceOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {serviceOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[min(780px,90vw)] -translate-x-1/2 pt-1">
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-white p-5 shadow-2xl md:grid-cols-3">

                    {services.map((service, index) => {
                      const Icon = serviceIcons[index] || Server;

                      return (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={closeMenu}
                          className="group flex min-h-[66px] items-center gap-3 rounded-lg px-3 py-3 transition hover:bg-orange-50"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#102B59] transition group-hover:bg-[#F07813] group-hover:text-white">
                            <Icon size={19} strokeWidth={1.8} />
                          </span>

                          <span className="text-sm font-semibold leading-5 text-[#102B59] transition group-hover:text-[#F07813]">
                            {service.title}
                          </span>
                        </Link>
                      );
                    })}

                    <Link
                      href="/services"
                      onClick={closeMenu}
                      className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-[#F07813] transition hover:bg-orange-50"
                    >
                      View All Services
                      <ArrowUpRight size={17} />
                    </Link>

                  </div>
                </div>
              )}
            </div>

            {/* OTHER NAVIGATION LINKS */}
            {links.slice(2, -1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-semibold text-slate-700 transition hover:text-[#F07813] 2xl:text-sm"
              >
                {item.name}
              </Link>
            ))}

            {/* COMPANY PROFILE DOWNLOAD */}
            <a
              href={companyProfile}
              download
              className="flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-slate-700 transition hover:text-[#F07813] 2xl:text-sm"
            >
              <FileText size={15} />
              Company Profile
              <Download size={13} />
            </a>

            {/* CONTACT */}
            <Link
              href="/contact"
              className="whitespace-nowrap text-[13px] font-semibold text-slate-700 transition hover:text-[#F07813] 2xl:text-sm"
            >
              Contact
            </Link>

          </div>

          {/* DESKTOP CTA */}
          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-2 rounded-md bg-[#102B59] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#F07813] 2xl:px-5 xl:flex"
          >
            Talk to an Expert
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setServiceOpen(false);
            }}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#102B59] transition hover:bg-slate-50 xl:hidden"
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-slate-100 bg-white shadow-xl xl:hidden"
        >
          <div className="mx-auto max-w-2xl px-5 py-5 sm:px-8">

            {/* MOBILE CONTACT */}
            <div className="mb-5 grid grid-cols-1 gap-3 rounded-lg bg-[#102B59] p-4 text-white sm:grid-cols-2">

              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 text-xs transition hover:text-[#F07813]"
              >
                <Phone size={16} className="text-[#F07813]" />
                {displayPhone}
              </a>

              <a
                href="mailto:info@mithratechnet.com"
                className="flex items-center gap-2 text-xs transition hover:text-[#F07813]"
              >
                <Mail size={16} className="text-[#F07813]" />
                info@mithratechnet.com
              </a>

            </div>

            <div className="flex flex-col">

              {/* HOME AND ABOUT */}
              {links.slice(0, 2).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-slate-100 py-4 text-sm font-semibold text-[#102B59] transition hover:text-[#F07813]"
                >
                  {item.name}
                </Link>
              ))}

              {/* MOBILE SERVICES */}
              <div className="border-b border-slate-100 py-4">

                <button
                  type="button"
                  onClick={() => setServiceOpen((prev) => !prev)}
                  aria-expanded={serviceOpen}
                  className="flex w-full items-center justify-between text-sm font-semibold text-[#102B59] transition hover:text-[#F07813]"
                >
                  <span>Our Services</span>

                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      serviceOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {serviceOpen && (
                  <div className="mt-4 grid grid-cols-1 gap-1 sm:grid-cols-2">

                    {services.map((service, index) => {
                      const Icon = serviceIcons[index] || Server;

                      return (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={closeMenu}
                          className="group flex items-center gap-3 rounded-lg px-3 py-3 transition hover:bg-orange-50"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#F07813] transition group-hover:bg-[#F07813] group-hover:text-white">
                            <Icon size={18} strokeWidth={1.8} />
                          </span>

                          <span className="text-sm font-semibold leading-5 text-[#102B59] transition group-hover:text-[#F07813]">
                            {service.title}
                          </span>
                        </Link>
                      );
                    })}

                    <Link
                      href="/services"
                      onClick={closeMenu}
                      className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-[#F07813] transition hover:bg-orange-50"
                    >
                      View All Services
                      <ArrowUpRight size={17} />
                    </Link>

                  </div>
                )}

              </div>

              {/* OTHER LINKS */}
              {links.slice(2, -1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-slate-100 py-4 text-sm font-semibold text-[#102B59] transition hover:text-[#F07813]"
                >
                  {item.name}
                </Link>
              ))}

              {/* COMPANY PROFILE DOWNLOAD */}
              <a
                href={companyProfile}
                download
                onClick={closeMenu}
                className="flex items-center gap-2 border-b border-slate-100 py-4 text-sm font-semibold text-[#102B59] transition hover:text-[#F07813]"
              >
                <FileText size={17} />
                Download Company Profile
                <Download size={15} className="ml-auto" />
              </a>

              {/* CONTACT */}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="border-b border-slate-100 py-4 text-sm font-semibold text-[#102B59] transition hover:text-[#F07813]"
              >
                Contact
              </Link>

              {/* MOBILE CTA */}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-5 flex items-center justify-center gap-2 rounded-md bg-[#F07813] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#102B59]"
              >
                Talk to an Expert
                <ArrowUpRight size={18} />
              </Link>

            </div>
          </div>
        </div>
      )}

    </header>
  );
}
