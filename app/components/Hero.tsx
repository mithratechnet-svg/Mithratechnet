
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  ShieldCheck,
  Wifi,
  Network,
  Activity,
  GitBranch,
  LockKeyhole,
} from "lucide-react";

const floatingItems = [
  {
    icon: Cloud,
    label: "Cloud",
    className: "left-[2%] top-[14%]",
  },
  {
    icon: ShieldCheck,
    label: "Secure",
    className: "right-[1%] top-[29%]",
  },
  {
    icon: Wifi,
    label: "Wireless",
    className: "right-[5%] bottom-[22%]",
  },
  {
    icon: GitBranch,
    label: "Branch Network",
    className: "left-[3%] bottom-[16%]",
  },
];

const capabilities = [
  "Consulting",
  "Network Design",
  "Implementation",
  "Security",
  "Support",
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#041B35] text-white">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-glow-one absolute -right-40 top-10 h-[550px] w-[550px] rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="hero-glow-two absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#F07813]/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(140,190,230,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(140,190,230,.8) 1px, transparent 1px)",
            backgroundSize: "76px 76px",
          }}
        />

        <div className="absolute left-0 top-[28%] h-px w-full bg-white/[0.04]" />
        <div className="absolute left-0 top-[72%] h-px w-full bg-white/[0.04]" />
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-5 lg:px-14 lg:py-20 xl:px-16">

        {/* LEFT CONTENT */}
        <div className="hero-content relative z-10">

          {/* EYEBROW */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-[#F07813]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300 sm:text-xs">
              IT Infrastructure, Engineered for Business
            </span>
          </div>

          {/* MAIN HEADING */}
          <h1 className="max-w-[720px] text-[42px] font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl xl:text-[68px]">
            Building Reliable IT Infrastructure for a{" "}
           <span className="text-[#F07813]">
  Connected Business
</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-7 max-w-[590px] text-[15px] leading-8 text-slate-300 sm:text-base md:text-lg">
            From network consulting and architecture to SD-WAN, cloud
            networking, implementation, cybersecurity, procurement and
            ongoing support. Mithratechnet helps businesses build,
            manage and optimize reliable IT infrastructure.
          </p>

          {/* BUTTONS */}
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
<Link
  href="/contact"
  className="group inline-flex min-h-[60px] items-center justify-center gap-3 rounded-xl bg-[#142F60] px-7 py-4 text-base font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F07813]"
>
  Discuss Your IT Requirements
  <ArrowRight
    size={20}
    className="transition-transform duration-300 group-hover:translate-x-1"
  />
</Link>

            <Link
              href="/services"
              className="group inline-flex min-h-[52px] items-center gap-3 px-3 py-3 text-sm font-bold text-white transition hover:text-[#F07813]"
            >
              Explore Our Services

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>

          {/* CAPABILITIES */}
          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400 sm:gap-x-5 sm:text-[11px]">

            {capabilities.map((item, index) => (
              <div key={item} className="flex items-center gap-4">
                <span>{item}</span>

                {index !== capabilities.length - 1 && (
                  <span className="h-px w-5 bg-slate-600" />
                )}
              </div>
            ))}

          </div>
        </div>

        {/* RIGHT NETWORK VISUAL */}
        <div className="hero-visual relative mx-auto mt-5 flex w-full max-w-[610px] items-center justify-center lg:mt-0">

          <div className="network-stage relative aspect-square w-full">

            {/* ORBIT RINGS */}
            <div className="network-orbit orbit-one absolute left-1/2 top-1/2 h-[65%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-sky-300/20" />

            <div className="network-orbit orbit-two absolute left-1/2 top-1/2 h-[75%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-blue-300/20" />

            <div className="network-orbit orbit-three absolute left-1/2 top-1/2 h-[88%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-sky-300/10" />

            {/* CONNECTION LINES */}
            <svg
              viewBox="0 0 600 600"
              className="absolute inset-0 h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="networkLine"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop stopColor="#58BDF8" stopOpacity="0.05" />
                  <stop offset="0.5" stopColor="#58BDF8" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#58BDF8" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              <path
                d="M300 300 L95 115 M300 300 L500 125 M300 300 L495 475 M300 300 L95 465"
                stroke="url(#networkLine)"
                strokeWidth="1.4"
                strokeDasharray="6 9"
                className="network-path"
              />

              <path
                d="M95 115 Q300 15 500 125 Q590 300 495 475 Q300 580 95 465 Q5 300 95 115"
                stroke="#5CB9F4"
                strokeOpacity=".18"
                strokeWidth="1.2"
              />

              <circle cx="95" cy="115" r="5" fill="#55BDF8" />
              <circle cx="500" cy="125" r="5" fill="#55BDF8" />
              <circle cx="495" cy="475" r="5" fill="#55BDF8" />
              <circle cx="95" cy="465" r="5" fill="#55BDF8" />

              <circle cx="95" cy="115" r="11" stroke="#55BDF8" strokeOpacity=".3" />
              <circle cx="500" cy="125" r="11" stroke="#55BDF8" strokeOpacity=".3" />
              <circle cx="495" cy="475" r="11" stroke="#55BDF8" strokeOpacity=".3" />
              <circle cx="95" cy="465" r="11" stroke="#55BDF8" strokeOpacity=".3" />
            </svg>

            {/* CENTRAL NETWORK NODE */}
            <div className="central-node absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">

              <div className="node-glow relative flex h-[100px] w-[100px] items-center justify-center rounded-full border border-sky-300/50 bg-[#0B3158] shadow-[0_0_60px_rgba(35,155,235,0.25)] sm:h-[115px] sm:w-[115px]">

                <div className="absolute inset-2 rounded-full border border-sky-300/20" />

                <div className="absolute inset-0 animate-ping rounded-full border border-sky-300/20 opacity-20" />

                <Network
                  size={42}
                  strokeWidth={1.5}
                  className="text-sky-300"
                />

                <span className="absolute right-2 top-4 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" />

              </div>

              <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-white">
                CORE
              </p>

              <p className="mt-1 text-[11px] font-bold tracking-[0.2em] text-sky-300">
                NETWORK
              </p>
            </div>

            {/* FLOATING TECHNOLOGY LABELS */}
            {floatingItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className={`floating-label floating-label-${index + 1} absolute z-30 flex items-center gap-2 rounded-sm border border-sky-300/30 bg-[#0B2A4A]/95 px-3 py-2.5 shadow-xl backdrop-blur-md sm:px-4 sm:py-3 ${item.className}`}
                >
                  <Icon size={17} className="text-sky-300" />

                  <span className="whitespace-nowrap text-[10px] font-semibold text-slate-200 sm:text-xs">
                    {item.label}
                  </span>
                </div>
              );
            })}

            {/* STATUS CARD */}
            <div className="status-card absolute right-[4%] top-[2%] z-30 border border-blue-300/25 bg-[#0B2A4A]/95 px-3 py-3 shadow-xl backdrop-blur-md sm:px-4 sm:py-4">

              <div className="flex items-center gap-2 text-[9px] text-slate-400 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Infrastructure status
              </div>

              <p className="mt-2 text-xs font-bold text-white sm:text-sm">
                Network Ready
              </p>
            </div>

            {/* VISIBILITY CARD */}
            <div className="status-card absolute bottom-[2%] left-[2%] z-30 flex items-center gap-3 border border-blue-300/25 bg-[#0B2A4A]/95 px-3 py-3 shadow-xl backdrop-blur-md sm:px-4">

              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-400/10 text-sky-300">
                <Activity size={20} />
              </div>

              <div>
                <p className="text-[10px] font-bold text-white sm:text-xs">
                  Network Visibility
                </p>

                <p className="mt-1 text-[9px] text-slate-400 sm:text-[10px]">
                  Monitor your infrastructure
                </p>
              </div>
            </div>

            {/* SECURITY LABEL */}
            <div className="absolute bottom-[20%] right-[2%] z-20 hidden items-center gap-2 text-[10px] font-semibold tracking-wider text-sky-300/80 sm:flex">
              <LockKeyhole size={14} />
              SECURE CONNECTION
            </div>

          </div>
        </div>

      </div>

      {/* BOTTOM ACCENT */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#F07813] via-[#1688D8] to-transparent" />

    </section>
  );
}
