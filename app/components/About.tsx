
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Network,
  Server,
  CheckCircle2,
  Target,
  Lightbulb,
} from "lucide-react";

const expertise = [
  "Enterprise Network Architecture",
  "IT Infrastructure Consulting",
  "Network Security Solutions",
  "Cloud & Hybrid Networking",
  "Managed IT & Network Support",
  "Data Center Networking",
];

const strengths = [
  {
    icon: Target,
    title: "Business-Focused Approach",
    description:
      "We understand your business requirements and recommend IT solutions aligned with your operational goals.",
  },
  {
    icon: ShieldCheck,
    title: "Security-Driven Solutions",
    description:
      "We focus on secure network architecture, infrastructure protection and reliable connectivity.",
  },
  {
    icon: Network,
    title: "Scalable Infrastructure",
    description:
      "We help businesses build flexible IT environments that can support future expansion.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#F07813]" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
                About Mithratechnet
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-[46px]">
              Building Reliable IT Infrastructure for a
              <span className="text-[#F07813]">
                {" "}Connected Future.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
              Mithratechnet provides IT infrastructure consulting, enterprise
              network solutions and network security services to help
              businesses build reliable, secure and scalable technology
              environments.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              From network architecture and implementation to cloud
              connectivity and ongoing IT support, we focus on practical
              technology solutions that support business performance,
              connectivity and growth.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {expertise.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#F07813]"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#102B59] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#F07813]"
            >
              Discuss Your IT Requirements
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="relative rounded-3xl border border-slate-200 bg-[#F5F8FC] p-5 shadow-xl shadow-blue-900/5 sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F07813]">
                    Our Expertise
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#102B59]">
                    Technology That Works
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B59] text-white">
                  <Server size={24} />
                </div>
              </div>

              <div className="grid gap-4">
                {strengths.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#102B59] transition-colors group-hover:bg-[#F07813] group-hover:text-white">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h4 className="font-bold text-[#102B59]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#102B59] p-5 text-white">
                <Lightbulb className="shrink-0 text-[#F07813]" size={25} />
                <p className="text-sm font-medium leading-6">
                  Practical IT solutions designed around your business needs.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 -z-10 h-32 w-32 rounded-3xl bg-[#F07813]/15 sm:-right-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
