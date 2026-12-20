
import Link from "next/link";
import {
  Building2,
  Factory,
  Landmark,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Hotel,
  Truck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Corporate Offices",
    description:
      "IT infrastructure, secure connectivity and enterprise network solutions for modern office environments.",
    services: ["Office Networking", "Network Security"],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Network infrastructure and reliable connectivity to support manufacturing facilities and operations.",
    services: ["Industrial Connectivity", "Infrastructure Support"],
  },
  {
    icon: Landmark,
    title: "Banking & Finance",
    description:
      "Security-conscious network infrastructure and connectivity solutions for financial environments.",
    services: ["Secure Networking", "Access Management"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Reliable network environments to support healthcare facilities and their technology requirements.",
    services: ["Hospital Networking", "Wireless Solutions"],
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Scalable network and wireless infrastructure for educational institutions and campuses.",
    services: ["Campus Networking", "Enterprise Wi-Fi"],
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-commerce",
    description:
      "Connectivity solutions for retail locations, business systems and distributed operations.",
    services: ["Branch Connectivity", "Network Support"],
  },
  {
    icon: Hotel,
    title: "Hospitality",
    description:
      "Network and wireless solutions for hotels, hospitality facilities and guest environments.",
    services: ["Guest Wi-Fi", "Network Infrastructure"],
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    description:
      "Business connectivity and network infrastructure for logistics facilities and multiple locations.",
    services: ["Multi-Location Networks", "WAN Connectivity"],
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute -left-40 top-10 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
            <span className="h-2 w-2 rounded-full bg-[#F07813]" />
            Industries We Serve
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-5xl">
            IT Infrastructure Solutions Across
            <span className="text-[#F07813]"> Industries</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Different industries have different technology requirements.
            We help businesses explore network infrastructure, connectivity
            and security solutions aligned with their operational needs.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <article
                key={industry.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition-all duration-300 group-hover:bg-[#102B59] group-hover:text-white">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#102B59]">
                  {industry.title}
                </h3>

                <p className="mt-3 min-h-[100px] text-sm leading-7 text-slate-500">
                  {industry.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Relevant Solutions
                  </p>

                  <ul className="space-y-2">
                    {industry.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-[#F07813]"
                        />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#102B59] p-7 text-center sm:p-10 lg:flex-row lg:text-left">
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Your industry. Your technology requirements.
            </h3>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Let's discuss an IT infrastructure approach that fits your
              business environment.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition-all hover:bg-white hover:text-[#102B59]"
          >
            Discuss Your Project
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}
