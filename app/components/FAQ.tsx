
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const faqs = [
  {
    question: "What services does Mithratechnet provide?",
    answer:
      "Mithratechnet provides IT infrastructure consulting, network consulting and architecture, network design and implementation, SD-WAN, cloud and hybrid networking, network security, routing and switching, wireless solutions, data center networking, monitoring, managed IT support and IT procurement.",
  },
  {
    question: "Do you provide enterprise network design and implementation?",
    answer:
      "Yes. We support enterprise network planning, architecture and implementation based on your organization's requirements, existing infrastructure and future connectivity needs.",
  },
  {
    question: "What network security solutions do you offer?",
    answer:
      "Our network security services include security-focused network architecture, firewall solutions, VPN connectivity, network segmentation and access control planning.",
  },
  {
    question: "Do you provide cloud and hybrid networking solutions?",
    answer:
      "Yes. We help businesses plan connectivity between cloud platforms and on-premises infrastructure, with an emphasis on secure access, performance and scalability.",
  },
  {
    question: "Can you support multiple office locations?",
    answer:
      "We can help plan network connectivity for distributed business locations, including WAN and SD-WAN solutions, depending on your technical and operational requirements.",
  },
  {
    question: "Do you provide ongoing IT and network support?",
    answer:
      "We offer managed IT and network support services, including troubleshooting, maintenance and infrastructure assistance. Contact our team to discuss the support scope you need.",
  },
  {
    question: "Do you help with IT and network equipment procurement?",
    answer:
      "Yes. We provide IT and network procurement assistance to help businesses identify equipment that matches their technical requirements and infrastructure plans.",
  },
  {
    question: "How can I request an IT infrastructure consultation?",
    answer:
      "You can contact Mithratechnet through our contact page, call +91 9059120655  or email info@mithratechnet.com. Share your project requirements and our team can discuss the next steps.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#F5F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F07813]">
              <span className="h-2 w-2 rounded-full bg-[#F07813]" />
              Frequently Asked Questions
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102B59] sm:text-4xl lg:text-5xl">
              Have Questions About Our
              <span className="text-[#F07813]"> IT Services?</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Find answers to common questions about our IT infrastructure,
              enterprise networking, cloud connectivity and network security
              services.
            </p>

            <div className="mt-8 rounded-2xl bg-[#102B59] p-6 text-white sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#F07813]">
                <MessageCircle size={25} />
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Still have questions?
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Talk to our team about your business technology requirements.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#102B59]"
              >
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-orange-200 shadow-lg shadow-blue-900/5"
                      : "border-slate-200 hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-bold leading-6 text-[#102B59] sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#F07813] text-white"
                          : "bg-blue-50 text-[#102B59]"
                      }`}
                    >
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-slate-100 px-5 pb-6 pt-4 text-sm leading-7 text-slate-600 sm:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
