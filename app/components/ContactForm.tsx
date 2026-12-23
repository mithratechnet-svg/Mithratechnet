
"use client";

import { FormEvent, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const services = [
  "Infrastructure Consulting",
  "Network Consulting & Architecture",
  "Network Design & Implementation",
  "SD-WAN Solutions",
  "Cloud & Hybrid Networking",
  "Network Security",
  "Routing & Switching",
  "Wireless & Wi-Fi Solutions",
  "Data Center Networking",
  "Monitoring & Optimization",
  "Managed IT & Network Support",
  "IT & Network Procurement",
  "Other Enquiry",
];

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current) return;

    setLoading(true);
    setSuccess("");
    setError("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError("Email service is not configured. Please try again later.");
      setLoading(false);
      return;
    }

    try {
      // Generate submission time only when the user submits.
      const timeField = formRef.current.querySelector<HTMLInputElement>(
        'input[name="time"]'
      );

      if (timeField) {
        timeField.value = new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        });
      }

      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        { publicKey }
      );

      setSuccess(
        "Thank you! Your enquiry has been sent successfully. Our team will contact you soon."
      );

      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS submission error:", err);

      setError(
        "Sorry, we could not send your enquiry. Please try again or contact us by phone or email."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="mt-8 space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Enter your name"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            maxLength={150}
            autoComplete="organization"
            placeholder="Enter company name"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            pattern="[0-9+() -]{8,20}"
            maxLength={20}
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="service"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Service Required *
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
        >
          <option value="" disabled>
            Select a service
          </option>

          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          placeholder="Describe your requirements..."
          className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
        />
      </div>

      {/* Submission time is populated during form submission */}
      <input
        type="hidden"
        name="time"
        defaultValue=""
      />

      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800"
        >
          <CheckCircle2 className="mt-0.5 shrink-0" size={20} />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            Sending Enquiry
            <Loader2 size={18} className="animate-spin" />
          </>
        ) : (
          <>
            Submit Enquiry
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="text-xs leading-5 text-slate-500">
        By submitting this form, you agree to be contacted regarding your
        enquiry.
      </p>
    </form>
  );
}
