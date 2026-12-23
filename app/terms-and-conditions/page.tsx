import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Mithratechnet",
  description:
    "Read the terms and conditions for using the Mithratechnet website and enquiring about our IT infrastructure, networking and cybersecurity services.",
  alternates: {
    canonical: "https://mithratechnet.com/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-[#0B1D38] px-5 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-5 flex items-center gap-3 text-[#F07813]">
            <FileText size={28} />
            <span className="text-sm font-bold uppercase tracking-[3px]">
              Legal Information
            </span>
          </div>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Terms &amp; Conditions
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Please read these terms before using our website or contacting
            Mithratechnet about our services.
          </p>

          <p className="mt-5 text-sm text-slate-400">
            Last updated: 20 December 2026
          </p>
        </div>
      </section>

      <section className="px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="space-y-10 text-sm leading-8 text-slate-600 sm:text-base">

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                1. Acceptance of Terms
              </h2>
              <p>
                Welcome to Mithratechnet. By accessing or using
                mithratechnet.com, you agree to these Terms &amp; Conditions.
                If you do not agree with these terms, please discontinue
                using the website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                2. About Our Services
              </h2>
              <p>
                Mithratechnet provides information about IT infrastructure
                consulting, network architecture, network design and
                implementation, SD-WAN, cloud networking, network security,
                routing and switching, wireless solutions, data center
                networking, monitoring, managed IT support and IT procurement.
              </p>
              <p className="mt-3">
                The availability, scope, specifications and delivery of
                services will be subject to separate discussions and
                written agreements between the parties.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                3. Website Usage
              </h2>
              <p>You agree not to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Use the website for unlawful or fraudulent purposes.</li>
                <li>Attempt to gain unauthorised access to website systems.</li>
                <li>Interfere with website functionality or security.</li>
                <li>Submit false, misleading or harmful information.</li>
                <li>Copy or misuse website content without permission.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                4. Enquiries and Communication
              </h2>
              <p>
                You may contact us through our website, email, telephone or
                WhatsApp. You are responsible for providing accurate contact
                details and relevant information when submitting an enquiry.
                Submitting an enquiry does not automatically create a service
                contract or guarantee acceptance of a project.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                5. Quotations and Payments
              </h2>
              <p>
                Pricing, payment schedules, taxes, deliverables and other
                commercial terms will be communicated separately where
                applicable. Quotations and proposals are subject to their
                stated validity periods and conditions. Project work will
                be governed by mutually agreed commercial terms.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                6. Intellectual Property
              </h2>
              <p>
                Unless otherwise stated, the text, branding, graphics,
                layouts and other materials displayed on this website are
                owned by or used with permission by Mithratechnet.
                You may not reproduce, distribute, modify or commercially
                exploit website materials without prior written permission,
                except where permitted by applicable law.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                7. Third-Party Products and Services
              </h2>
              <p>
                IT infrastructure projects may involve third-party hardware,
                software, platforms, licences or service providers. Such
                products and services may be subject to their own warranties,
                licence terms, availability and support policies. Where
                applicable, those third-party terms will also apply.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                8. Website Information and Availability
              </h2>
              <p>
                We aim to keep website information useful and current.
                However, information is provided for general informational
                purposes and may change without notice. We do not guarantee
                that the website will always be available, uninterrupted,
                error-free or free from harmful components.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                9. Limitation of Liability
              </h2>
              <p>
                To the extent permitted by applicable law, Mithratechnet
                shall not be liable for indirect, incidental, special or
                consequential losses arising from the use of, or inability
                to use, this website. Nothing in these terms excludes
                liability that cannot legally be excluded under applicable
                law.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                10. External Links
              </h2>
              <p>
                Our website may link to external websites for convenience.
                We do not control those websites and are not responsible
                for their content, availability, policies or practices.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                11. Privacy
              </h2>
              <p>
                Your use of this website is also subject to our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#F07813] hover:underline"
                >
                  Privacy Policy
                </Link>
                , which explains how information may be collected and used.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                12. Changes to These Terms
              </h2>
              <p>
                We may revise these Terms &amp; Conditions from time to time.
                Updated terms will be published on this page with a revised
                date. Continued use of the website after changes are
                published will be subject to the updated terms, to the
                extent permitted by law.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                13. Governing Law
              </h2>
              <p>
                These terms are governed by the applicable laws of India.
                Any disputes will be subject to the jurisdiction of the
                competent courts in Hyderabad, Telangana, subject to
                applicable law.
              </p>
            </section>

            <section className="rounded-xl border border-orange-100 bg-orange-50 p-6">
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                14. Contact Information
              </h2>

              <p>
                For questions about these Terms &amp; Conditions, contact:
              </p>

              <div className="mt-4 space-y-2">
                <p>
                  <strong className="text-[#142F60]">Company:</strong>{" "}
                  Mithratechnet
                </p>

                <p>
                  <strong className="text-[#142F60]">Email:</strong>{" "}
                  <a
                    href="mailto:info@mithratechnet.com"
                    className="font-semibold text-[#F07813] hover:underline"
                  >
                    info@mithratechnet.com
                  </a>
                </p>

                <p>
                  <strong className="text-[#142F60]">Phone:</strong>{" "}
                  +91 9059120655 
                </p>

                <p>
                  <strong className="text-[#142F60]">Address:</strong>{" "}
                  Sai Pradeepika Residency, Plot 98, 99, Flat 302,
                  Sri Balaji Nagar Colony, Street No. 5, Puppalaguda -
                  Manikonda, Rangareddy District, Hyderabad - 500089.
                </p>
              </div>
            </section>

          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-[#142F60] transition hover:text-[#F07813]"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}