
import Link from "next/link";
import {
  ShieldCheck,
  Network,
  Headset,
  Layers3,
  CheckCircle2,
  ArrowUpRight,
  Settings2,
  TrendingUp,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Security-Focused Approach",
    description:
      "We prioritize network security through thoughtful architecture, access controls and infrastructure protection.",
  },
  {
    icon: Network,
    number: "02",
    title: "Reliable Network Solutions",
    description:
      "We design and implement dependable network environments to support business connectivity and performance.",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Scalable IT Infrastructure",
    description:
      "Our infrastructure solutions are planned to accommodate changing business requirements and future expansion.",
  },
  {
    icon: Headset,
    number: "04",
    title: "Technical Support",
    description:
      "We help businesses address IT and network challenges through troubleshooting, maintenance and technical assistance.",
  },
  {
    icon: Settings2,
    number: "05",
    title: "Tailored Technology",
    description:
      "We consider your existing environment, business goals and technical needs before recommending solutions.",
  },
  {
    icon: TrendingUp,
    number: "06",
    title: "Business-Oriented Delivery",
    description:
      "We focus on practical implementations that support operational efficiency, continuity and business growth.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#F5F8FC] py-20 sm:py-24 lg:py-28">
      <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
            <span className="h-2 w-2 rounded-full bg-[#F07813]" />
            Why Mithratechnet
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-5xl">
            The Right Technology Partner for Your
            <span className="text-[#F07813]"> IT Infrastructure</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Choose a practical, security-conscious approach to enterprise
            networking and IT infrastructure. We focus on solutions that
            address your technical requirements and support your business.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition-all duration-300 group-hover:bg-[#102B59] group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <span className="text-3xl font-extrabold text-slate-100 transition-colors group-hover:text-orange-100">
                    {reason.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#102B59]">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {reason.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#F07813]">
                  <CheckCircle2 size={17} />
                  Business-focused solutions
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F07813] transition-all duration-300 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#102B59] p-7 text-center sm:p-10 lg:flex-row lg:text-left">
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Looking for the right IT solution?
            </h3>
            <p className="mt-3 text-sm leading-7 text-blue-100">
              Let's understand your requirements and plan your next step.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#102B59]"
          >
            Talk to Our Team
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}
