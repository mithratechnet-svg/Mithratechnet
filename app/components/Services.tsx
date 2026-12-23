
import Link from "next/link";
import {
  ArrowUpRight,
  Network,
  ShieldCheck,
  Cloud,
  Server,
  Wifi,
  Activity,
  Headphones,
  ShoppingCart,
  Settings,
  GitBranch,
  Layers,
} from "lucide-react";

import { services } from "@/app/data/services";

const serviceIcons = [
  Network,
  GitBranch,
  Settings,
  Activity,
  Cloud,
  ShieldCheck,
  Network,
  Wifi,
  Server,
  Activity,
  Headphones,
  ShoppingCart,
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">

        {/* SECTION HEADING */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#F07813]" />
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#F07813]">
                Our Services
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-5xl">
              Complete IT Infrastructure &
              <span className="text-[#F07813]">
                {" "}Network Solutions
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              We deliver practical IT infrastructure, enterprise
              networking, cloud connectivity and security solutions
              designed to support modern business requirements.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit shrink-0 items-center gap-3 rounded-md bg-[#102B59] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#F07813]"
          >
            View All Services
            <ArrowUpRight size={18} />
          </Link>

        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {services.map((service, index) => {
            const Icon = serviceIcons[index] || Layers;

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F07813] hover:shadow-xl sm:p-7"
              >

                {/* Card number */}
                <div className="mb-7 flex items-center justify-between">

                  <span className="text-sm font-extrabold tracking-widest text-[#F07813]">
                    {service.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B59]/5 transition-all duration-300 group-hover:bg-[#102B59]">
                    <Icon
                      size={24}
                      strokeWidth={1.8}
                      className="text-[#F07813]"
                    />
                  </div>

                </div>

                {/* Title */}
                <h3 className="text-lg font-bold leading-7 text-[#102B59] transition group-hover:text-[#F07813]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                {/* Bottom link */}
                <div className="mt-auto flex items-center justify-between pt-6">

                  <span className="text-xs font-bold uppercase tracking-wider text-[#102B59] transition group-hover:text-[#F07813]">
                    Explore Service
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 transition group-hover:border-[#F07813] group-hover:bg-[#F07813]">
                    <ArrowUpRight
                      size={17}
                      className="text-[#102B59] transition group-hover:text-white"
                    />
                  </div>

                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F07813] transition-all duration-300 group-hover:w-full" />

              </Link>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 rounded-xl bg-[#102B59] p-7 sm:p-10 lg:mt-16 lg:flex lg:items-center lg:justify-between">

          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Need the Right Technology Solution?
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              Discuss your infrastructure, networking and
              cybersecurity requirements with our team.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0">

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="tel:+919059120655 "
              className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102B59]"
            >
              Call +91 9059120655 
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
