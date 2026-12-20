
import Link from "next/link";
import {
  Search,
  ClipboardList,
  Network,
  Settings,
  ShieldCheck,
  Headset,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Understand Requirements",
    description:
      "We discuss your business goals, existing IT environment and technical requirements to understand the challenges.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Assessment & Planning",
    description:
      "We evaluate infrastructure requirements and plan an appropriate network or IT solution for your environment.",
  },
  {
    number: "03",
    icon: Network,
    title: "Solution Design",
    description:
      "We develop a practical solution architecture with a focus on security, connectivity, scalability and performance.",
  },
  {
    number: "04",
    icon: Settings,
    title: "Implementation",
    description:
      "We work towards deploying the planned infrastructure and network solutions according to the agreed requirements.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Testing & Validation",
    description:
      "We validate the implemented solution to check connectivity, functionality and alignment with the project requirements.",
  },
  {
    number: "06",
    icon: Headset,
    title: "Support & Optimization",
    description:
      "We provide ongoing technical assistance and help identify opportunities to improve your IT environment.",
  },
];

export default function WorkProcess() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#F5F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
            <span className="h-2 w-2 rounded-full bg-[#F07813]" />
            How We Work
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-5xl">
            Our Approach to Delivering
            <span className="text-[#F07813]"> IT Solutions</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            A structured approach helps us understand your requirements,
            plan suitable technology solutions and work towards reliable
            implementation.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#102B59] text-white transition-colors duration-300 group-hover:bg-[#F07813]">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-4xl font-extrabold text-slate-100 group-hover:text-orange-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#102B59]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F07813]">
                    Next Step
                    <ArrowRight size={15} />
                  </div>
                )}

                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-[#F07813] transition-all duration-300 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-[#102B59] p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F07813]">
                Let's Get Started
              </p>

              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Have an IT infrastructure project in mind?
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Share your requirements with our team and let's discuss
                a suitable technology approach for your business.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#F07813] px-6 py-4 text-sm font-bold text-white transition-all hover:bg-white hover:text-[#102B59]"
            >
              Start a Conversation
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
