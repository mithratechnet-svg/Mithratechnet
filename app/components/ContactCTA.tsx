
import Link from "next/link";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  Network,
  CheckCircle2,
} from "lucide-react";

const benefits = [
  "IT Infrastructure Consulting",
  "Enterprise Network Solutions",
  "Network Security Services",
  "Managed IT & Network Support",
];

export default function ContactCTA() {
  return (
    <section
      id="contact-cta"
      className="relative overflow-hidden bg-[#0B1D38] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Effects */}
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#F07813]" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                Let's Work Together
              </span>
            </div>

            <h2 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Strengthen Your
              <span className="text-[#F07813]">
                {" "}IT Infrastructure?
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Whether you need enterprise network consulting, network
              security, cloud connectivity or managed IT support,
              Mithratechnet is ready to discuss your technology requirements.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#F07813]"
                  />
                  <span className="text-sm font-medium text-blue-50">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#F07813] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#102B59]"
              >
                Discuss Your Project
                <ArrowUpRight size={19} />
              </Link>

              <a
                href="https://wa.me/919059120655 "
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/25 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#102B59]"
              >
                <MessageCircle size={19} />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right Contact Card */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F07813] text-white">
              <ShieldCheck size={28} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-white">
              Connect With Our Team
            </h3>

            <p className="mt-3 text-sm leading-7 text-blue-100/70">
              Get in touch to discuss your IT infrastructure and
              networking requirements.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href="tel:+919059120655 "
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F07813]">
                  <Phone size={21} />
                </div>

                <div>
                  <p className="text-xs font-medium text-blue-100/60">
                    Call Us
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    +91 9059120655 
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="ml-auto text-blue-100/50 transition-colors group-hover:text-[#F07813]"
                />
              </a>

              <a
                href="mailto:info@mithratechnet.com"
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F07813]">
                  <Mail size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-blue-100/60">
                    Email Us
                  </p>
                  <p className="mt-1 break-all text-sm font-bold text-white">
                    info@mithratechnet.com
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="ml-auto shrink-0 text-blue-100/50 transition-colors group-hover:text-[#F07813]"
                />
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F07813]">
                  <Network size={21} />
                </div>

                <div>
                  <p className="text-xs font-medium text-blue-100/60">
                    Our Location
                  </p>
                  <p className="mt-1 text-sm font-bold leading-6 text-white">
                    Puppalaguda, Manikonda,
                    <br />
                    Hyderabad, Telangana 500089
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-center text-xs leading-6 text-blue-100/60">
                Mithratechnet – IT Solutions & Cybersecurity
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
