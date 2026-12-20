
import Link from "next/link";
import {
  Network,
  ShieldCheck,
  Cloud,
  Server,
  Router,
  Wifi,
  Activity,
  Settings,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const capabilities = [
  {
    icon: Network,
    title: "Enterprise Networking",
    description:
      "Network architecture, LAN, WAN, routing, switching and enterprise connectivity solutions.",
    technologies: ["LAN & WAN", "Routing & Switching", "Network Architecture"],
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    description:
      "Security-focused network environments with protection, access management and secure connectivity.",
    technologies: ["Firewall Solutions", "VPN Connectivity", "Network Segmentation"],
  },
  {
    icon: Cloud,
    title: "Cloud & Hybrid Networking",
    description:
      "Securely connect cloud platforms and on-premises infrastructure for flexible business operations.",
    technologies: ["Cloud Connectivity", "Hybrid Infrastructure", "Secure Access"],
  },
  {
    icon: Server,
    title: "Data Center Infrastructure",
    description:
      "Infrastructure planning and connectivity solutions for enterprise data center environments.",
    technologies: ["Data Center Networking", "Switching", "Infrastructure Planning"],
  },
  {
    icon: Router,
    title: "SD-WAN & Connectivity",
    description:
      "Modern connectivity approaches designed to support distributed offices and business locations.",
    technologies: ["SD-WAN", "Branch Connectivity", "WAN Optimization"],
  },
  {
    icon: Wifi,
    title: "Wireless Solutions",
    description:
      "Reliable wireless network planning and deployment for offices and business environments.",
    technologies: ["Enterprise Wi-Fi", "Wireless Planning", "Access Points"],
  },
  {
    icon: Activity,
    title: "Network Monitoring",
    description:
      "Monitor network performance, identify issues and improve infrastructure visibility.",
    technologies: ["Performance Monitoring", "Troubleshooting", "Optimization"],
  },
  {
    icon: Settings,
    title: "Managed IT Support",
    description:
      "Technical assistance and infrastructure support to help maintain reliable IT operations.",
    technologies: ["IT Support", "Maintenance", "Technical Assistance"],
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
              <span className="h-2 w-2 rounded-full bg-[#F07813]" />
              Technical Capabilities
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-5xl">
              Comprehensive IT & Network
              <span className="text-[#F07813]"> Capabilities</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Explore our technical capabilities across enterprise networking,
              IT infrastructure, cloud connectivity and network security.
              We help businesses plan and implement technology solutions
              around their operational requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#102B59] px-5 py-3 text-sm font-bold text-[#102B59] transition-all hover:bg-[#102B59] hover:text-white lg:self-end"
          >
            Discuss Your Requirements
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Capability Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#102B59] text-white transition-colors duration-300 group-hover:bg-[#F07813]">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-lg font-bold leading-7 text-[#102B59]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Areas
                  </p>

                  <ul className="space-y-2.5">
                    {item.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="flex items-start gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#F07813]"
                        />
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 rounded-2xl border border-blue-100 bg-[#F5F8FC] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#F07813] shadow-sm">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#102B59]">
                Technology aligned with your business requirements
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                From infrastructure planning to network implementation and
                ongoing support, explore practical solutions for your IT
                environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
