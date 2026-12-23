import Link from "next/link";
import { Download, FileText, ArrowRight, ShieldCheck } from "lucide-react";

export default function CompanyProfile() {
  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">

          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600">
              <FileText size={16} />
              Company Overview
            </span>

            <h2 className="text-3xl font-bold leading-tight text-[#0B1D38] md:text-4xl">
              Discover Mithra TechNet
              <span className="block text-[#F07813]">
                Company Profile
              </span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Learn more about Mithra TechNet, our IT infrastructure
              expertise, technology capabilities, service offerings,
              delivery approach, and commitment to helping businesses
              build reliable and secure IT environments.
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
              <ShieldCheck className="text-green-600" size={20} />
              <span>Our services, capabilities and delivery approach</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/documents/Mithratechnet_Company_Profile.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                <Download size={18} />
                Download Company Profile
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#0B1D38] px-6 py-3 font-semibold text-[#0B1D38] transition hover:bg-[#0B1D38] hover:text-white"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-sm rounded-2xl bg-gradient-to-br from-[#0B1D38] to-[#102B59] p-8 text-white shadow-xl">
              <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-xl bg-white/10">
                <FileText size={36} className="text-[#F07813]" />
              </div>

              <p className="text-sm font-semibold uppercase tracking-widest text-orange-300">
                Mithra TechNet
              </p>

              <h3 className="mt-3 text-3xl font-bold">
                Company Profile
              </h3>

              <p className="mt-4 text-sm leading-6 text-slate-300">
                Explore our IT infrastructure services, technical
                expertise and business solutions.
              </p>

              <div className="mt-10 border-t border-white/20 pt-5 text-sm text-slate-300">
                IT Infrastructure · Networking · Cloud · Security
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}