
import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Headphones,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Mithratechnet | IT Solutions & Cybersecurity Hyderabad",
  description:
    "Contact Mithratechnet for IT infrastructure consulting, network solutions, cybersecurity, cloud networking, IT procurement and technical support in Hyderabad.",
  keywords: [
    "Contact Mithratechnet",
    "IT solutions company Hyderabad",
    "network consulting Hyderabad",
    "cybersecurity services Hyderabad",
    "IT infrastructure support",
    "Mithratechnet contact number",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/contact",
  },
  openGraph: {
    title: "Contact Mithratechnet | IT Solutions & Cybersecurity",
    description:
      "Talk to Mithratechnet about your IT infrastructure, networking and cybersecurity requirements.",
    url: "https://mithratechnet.com/contact",
    siteName: "Mithratechnet",
    type: "website",
    images: ["/images/contact-mithratechnet.jpg"],
  },
};

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 9059120655 ",
    href: "tel:+919059120655 ",
    description: "Speak with our team about your IT requirements.",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "info@mithratechnet.com",
    href: "mailto:info@mithratechnet.com",
    description: "Send us your project details and enquiries.",
  },
  {
    icon: MapPin,
    title: "Our Office",
    value: "Puppalaguda, Manikonda, Hyderabad",
    href: "https://www.google.com/maps/search/?api=1&query=Sai+Pradeepika+Residency+Plot+98+99+Flat+302+Sri+Balaji+Nagar+Colony+Puppalaguda+Manikonda+Hyderabad+500089",
    description: "Rangareddy District, Telangana - 500089.",
  },
];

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

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="relative bg-[#0B1D38] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F07813]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-orange-400">
            <span className="h-1 w-8 rounded-full bg-[#F07813]" />
            CONTACT MITHRATECHNET
          </div>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Let's Build a More
            <span className="text-[#F07813]"> Secure & Connected </span>
            Business.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Have an IT infrastructure, networking or cybersecurity requirement?
            Connect with our team to discuss your business technology needs.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Send an Enquiry <ArrowRight size={18} />
            </a>

            <a
              href="https://wa.me/919059120655 "
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-[#F07813]">
              Get In Touch
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B59] md:text-4xl">
              We're Here to Help
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Reach out through your preferred contact channel. Share your
              requirements and let us understand how we can assist.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.title === "Our Office" ? "_blank" : undefined}
                  rel={
                    item.title === "Our Office"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F07813] transition group-hover:bg-[#F07813] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-[#102B59]">
                    {item.title}
                  </h3>

                  <p className="mt-3 break-words font-semibold text-[#F07813]">
                    {item.value}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM AND ADDRESS */}
      <section id="contact-form" className="bg-slate-50 px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* CONTACT FORM */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            <p className="font-bold uppercase tracking-widest text-[#F07813]">
              Send Your Enquiry
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B59]">
              Tell Us About Your Project
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Fill in the details below. Our team can review your enquiry and
              get in touch.
            </p>

            <form
              action="https://formsubmit.co/info@mithratechnet.com"
              method="POST"
              className="mt-8 space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Website Enquiry - Mithratechnet"
              />
              <input type="hidden" name="_captcha" value="true" />
              <input
                type="hidden"
                name="_next"
                value="https://mithratechnet.com/contact?submitted=true"
              />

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
                  placeholder="Describe your requirements..."
                  className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-[#F07813] focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-bold text-white transition hover:bg-orange-600"
              >
                Submit Enquiry <ArrowRight size={18} />
              </button>

              <p className="text-xs leading-5 text-slate-500">
                By submitting this form, you agree to be contacted regarding
                your enquiry.
              </p>
            </form>
          </div>

          {/* OFFICE INFORMATION */}
          <div className="space-y-7">
            <div className="rounded-2xl bg-[#0B1D38] p-7 text-white md:p-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-orange-400">
                <MapPin size={28} />
              </div>

              <h2 className="text-2xl font-bold">Visit Our Office</h2>

              <p className="mt-5 leading-8 text-slate-300">
                Sai Pradeepika Residency,
                <br />
                Plot 98, 99, Flat 302,
                <br />
                Sri Balaji Nagar Colony,
                <br />
                Street No. 5, Puppalaguda - Manikonda,
                <br />
                Rangareddy District,
                <br />
                Hyderabad, Telangana - 500089.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Sai+Pradeepika+Residency+Plot+98+99+Flat+302+Sri+Balaji+Nagar+Colony+Puppalaguda+Manikonda+Hyderabad+500089"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-5 py-3 font-semibold transition hover:bg-orange-600"
              >
                Get Directions <ArrowRight size={17} />
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <Clock className="text-[#F07813]" size={24} />
                <h3 className="text-xl font-bold text-[#102B59]">
                  Business Enquiries
                </h3>
              </div>
              <p className="mt-4 leading-7 text-slate-600">
                Contact us by phone, email or WhatsApp to discuss your IT
                infrastructure and networking requirements.
              </p>
              <p className="mt-4 text-sm text-slate-500">
                Please contact us to confirm availability for a meeting.
              </p>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-orange-50 p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#F07813]" size={26} />
                <h3 className="text-xl font-bold text-[#102B59]">
                  IT & Network Expertise
                </h3>
              </div>
              <p className="mt-3 leading-7 text-slate-600">
                Explore our IT infrastructure, networking, cloud and security
                services for business environments.
              </p>
              <Link
                href="/solutions"
                className="mt-5 inline-flex items-center gap-2 font-bold text-[#F07813] hover:gap-3"
              >
                Explore Solutions <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-2xl bg-[#102B59] p-8 text-white md:flex-row md:items-center md:p-12">
          <div>
            <div className="mb-3 flex items-center gap-2 text-orange-400">
              <Headphones size={20} />
              <span className="text-sm font-bold uppercase tracking-widest">
                Let's Connect
              </span>
            </div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Have a Technology Requirement?
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-300">
              Talk to Mithratechnet about your next IT infrastructure project.
            </p>
          </div>

          <a
            href="tel:+919059120655 "
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-bold text-white transition hover:bg-orange-600"
          >
            <Phone size={18} /> Call Our Team
          </a>
        </div>
      </section>

      {/* CONTACT PAGE STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Mithratechnet",
            url: "https://mithratechnet.com/contact",
            mainEntity: {
              "@type": "Organization",
              name: "Mithratechnet",
              url: "https://mithratechnet.com",
              telephone: "+919059120655 ",
              email: "info@mithratechnet.com",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Sai Pradeepika Residency, Plot 98, 99, Flat 302, Sri Balaji Nagar Colony, Street No. 5, Puppalaguda - Manikonda",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500089",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+919059120655 ",
                email: "info@mithratechnet.com",
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: ["English", "Telugu"],
              },
            },
          }),
        }}
      />
    </main>
  );
}
