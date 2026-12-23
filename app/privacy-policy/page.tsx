import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Mithratechnet",
  description:
    "Learn how Mithratechnet collects, uses and protects your personal information when you visit our website or contact us.",
  alternates: {
    canonical: "https://mithratechnet.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-[#0B1D38] px-5 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-5 flex items-center gap-3 text-[#F07813]">
            <ShieldCheck size={28} />
            <span className="text-sm font-bold uppercase tracking-[3px]">
              Legal Information
            </span>
          </div>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Your privacy is important to us. This policy explains how
            Mithratechnet collects, uses and protects information when you
            visit our website or contact our team.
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
                1. Introduction
              </h2>
              <p>
                Mithratechnet (referred to as &quot;we&quot;, &quot;our&quot;
                or &quot;us&quot;) respects your privacy. This Privacy Policy
                explains how information may be collected, used and protected
                when you visit mithratechnet.com, submit an enquiry or
                communicate with us regarding our IT infrastructure,
                networking, cybersecurity and support services.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                2. Information We Collect
              </h2>
              <p>Depending on your interaction with our website, we may collect:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Name, email address and phone number.</li>
                <li>Business and company information you provide.</li>
                <li>Project requirements and enquiry details.</li>
                <li>Messages submitted through contact forms or email.</li>
                <li>
                  Technical information such as browser type, device
                  information and website usage data, where collected.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                3. How We Use Your Information
              </h2>
              <p>We may use collected information to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Respond to enquiries and service requests.</li>
                <li>Understand your business and IT requirements.</li>
                <li>Provide information about our services.</li>
                <li>Improve website performance and user experience.</li>
                <li>Maintain website security.</li>
                <li>Meet applicable legal obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                4. Cookies and Analytics
              </h2>
              <p>
                Our website or its service providers may use cookies and
                similar technologies to support website functionality,
                understand website traffic and improve user experience.
                You can manage cookies through your browser settings.
                Disabling certain cookies may affect some website features.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                5. Sharing of Information
              </h2>
              <p>
                We do not sell your personal information. We may share
                information with service providers when necessary to operate
                our website or respond to your requests. We may also disclose
                information when required by applicable law or a lawful
                request from an authorised authority.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                6. Data Security
              </h2>
              <p>
                We take reasonable measures intended to protect information
                against unauthorised access, loss, misuse or disclosure.
                However, no internet transmission or electronic storage
                method can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                7. Data Retention
              </h2>
              <p>
                We retain information for as long as reasonably necessary
                for the purposes described in this policy, including
                responding to enquiries, maintaining business records and
                meeting applicable legal obligations.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                8. Third-Party Websites
              </h2>
              <p>
                Our website may contain links to third-party websites or
                services. We are not responsible for their privacy practices,
                content or security. Please review their respective privacy
                policies before sharing information.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                9. Your Privacy Rights
              </h2>
              <p>
                Subject to applicable law, you may request access to,
                correction of or deletion of personal information that you
                have shared with us. You may contact us with questions
                regarding the handling of your information.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                10. Children&apos;s Privacy
              </h2>
              <p>
                Our website and services are intended for business and
                professional use. We do not knowingly seek to collect
                personal information from children through this website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                11. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time.
                Any revised version will be published on this page with
                an updated revision date.
              </p>
            </section>

            <section className="rounded-xl border border-orange-100 bg-orange-50 p-6">
              <h2 className="mb-3 text-xl font-bold text-[#142F60]">
                12. Contact Us
              </h2>

              <p>
                For questions or requests regarding this Privacy Policy,
                contact Mithratechnet:
              </p>

              <div className="mt-4 space-y-2">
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