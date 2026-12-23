
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Network,
  Server,
  ShieldCheck,
  Cloud,
  Wifi,
  Workflow,
  Activity,
  Database,
  Settings,
  Headphones,
  ShoppingCart,
  Layers3,
  CheckCircle2,
  Search,
  ClipboardCheck,
  DraftingCompass,
  Wrench,
  Gauge,
  Phone,
  Mail,
  MapPin,
  Building2,
  Cable,
  Router,
  LockKeyhole,
} from "lucide-react";

export const metadata: Metadata = {
  title: "IT & Network Infrastructure Services in Hyderabad | Mithra TechNet",
  description:
    "Explore IT infrastructure and network services from Mithra TechNet, including network architecture, SD-WAN, cloud networking, cybersecurity, wireless, data center networking and managed IT support in Hyderabad.",
  keywords: [
    "IT infrastructure services Hyderabad",
    "network infrastructure services Hyderabad",
    "network consulting company Hyderabad",
    "network design and implementation",
    "SD-WAN solutions Hyderabad",
    "cloud networking services",
    "network security services",
    "managed network support",
    "data center networking",
    "enterprise IT solutions",
  ],
  alternates: {
    canonical: "https://mithratechnet.com/services",
  },
  openGraph: {
    title: "IT & Network Infrastructure Services | Mithra TechNet",
    description:
      "Discover network consulting, infrastructure planning, cloud networking, security and managed IT services for businesses.",
    url: "https://mithratechnet.com/services",
    siteName: "Mithra TechNet",
    type: "website",
    images: [
      {
        url: "/images/services-enterprise-network.png",
        width: 1200,
        height: 630,
        alt: "Enterprise IT and network infrastructure services",
      },
    ],
  },
};

const services = [
  {
    number: "01",
    title: "Infrastructure Consulting",
    slug: "infrastructure-consulting",
    description:
      "Assess existing IT environments, identify infrastructure gaps and develop practical technology roadmaps aligned with business requirements.",
    icon: Layers3,
    capabilities: [
      "IT infrastructure assessment",
      "Technology planning",
      "Capacity and scalability review",
    ],
  },
  {
    number: "02",
    title: "Network Consulting & Architecture",
    slug: "network-consulting-architecture",
    description:
      "Plan reliable enterprise network architectures with structured connectivity, segmentation and infrastructure design.",
    icon: Network,
    capabilities: [
      "Network architecture planning",
      "LAN and WAN strategy",
      "Network scalability planning",
    ],
  },
  {
    number: "03",
    title: "Network Design & Implementation",
    slug: "network-design-implementation",
    description:
      "Design and coordinate network infrastructure solutions based on site requirements, connectivity needs and operational objectives.",
    icon: Workflow,
    capabilities: [
      "Network topology design",
      "LAN and WAN deployment planning",
      "Infrastructure configuration support",
    ],
  },
  {
    number: "04",
    title: "SD-WAN Solutions",
    slug: "sd-wan-solutions",
    description:
      "Plan software-defined WAN environments to improve connectivity management across branch offices and distributed business locations.",
    icon: Router,
    capabilities: [
      "SD-WAN architecture",
      "Branch connectivity planning",
      "Traffic management strategy",
    ],
  },
  {
    number: "05",
    title: "Cloud & Hybrid Networking",
    slug: "cloud-hybrid-networking",
    description:
      "Connect on-premises infrastructure with cloud environments through structured hybrid networking and secure connectivity planning.",
    icon: Cloud,
    capabilities: [
      "Hybrid network architecture",
      "Cloud connectivity planning",
      "Network integration strategy",
    ],
  },
  {
    number: "06",
    title: "Network Security",
    slug: "network-security",
    description:
      "Strengthen network environments through security architecture, access control planning, segmentation and infrastructure risk reviews.",
    icon: ShieldCheck,
    capabilities: [
      "Network security assessment",
      "Firewall architecture planning",
      "Network access control strategy",
    ],
  },
  {
    number: "07",
    title: "Routing & Switching",
    slug: "routing-switching",
    description:
      "Develop structured routing and switching designs for reliable communication between network devices, offices and business systems.",
    icon: Cable,
    capabilities: [
      "Routing architecture",
      "Switching infrastructure planning",
      "VLAN and segmentation design",
    ],
  },
  {
    number: "08",
    title: "Wireless & Wi-Fi Solutions",
    slug: "wireless-wifi-solutions",
    description:
      "Plan wireless networks with coverage, capacity and connectivity requirements in mind for offices and enterprise environments.",
    icon: Wifi,
    capabilities: [
      "Wireless site assessment",
      "Wi-Fi coverage planning",
      "Wireless network architecture",
    ],
  },
  {
    number: "09",
    title: "Data Center Networking",
    slug: "data-center-networking",
    description:
      "Plan data center network environments that support server connectivity, traffic flow, infrastructure availability and future expansion.",
    icon: Database,
    capabilities: [
      "Data center network architecture",
      "Server connectivity planning",
      "Network redundancy design",
    ],
  },
  {
    number: "10",
    title: "Network Monitoring & Optimization",
    slug: "network-monitoring-optimization",
    description:
      "Improve network visibility and operational performance through monitoring strategies, infrastructure reviews and optimization planning.",
    icon: Activity,
    capabilities: [
      "Network performance assessment",
      "Monitoring strategy",
      "Network optimization recommendations",
    ],
  },
  {
    number: "11",
    title: "Managed IT & Network Support",
    slug: "managed-it-network-support",
    description:
      "Support business IT operations through structured infrastructure maintenance, network troubleshooting and ongoing technical assistance.",
    icon: Headphones,
    capabilities: [
      "IT infrastructure support",
      "Network troubleshooting",
      "Maintenance planning",
    ],
  },
  {
    number: "12",
    title: "IT & Network Procurement",
    slug: "it-network-procurement",
    description:
      "Plan IT and networking equipment requirements based on technical specifications, compatibility, capacity and project needs.",
    icon: ShoppingCart,
    capabilities: [
      "Hardware requirement planning",
      "Technical specification review",
      "Equipment selection support",
    ],
  },
];

const challenges = [
  {
    icon: Activity,
    title: "Unstable Network Performance",
    description:
      "Connectivity interruptions, slow network response and limited visibility can affect everyday business operations.",
  },
  {
    icon: LockKeyhole,
    title: "Infrastructure Security Gaps",
    description:
      "Unstructured access controls and network configurations can create avoidable infrastructure risks.",
  },
  {
    icon: Cloud,
    title: "Complex Cloud Connectivity",
    description:
      "Connecting offices, data centers and cloud platforms requires a coordinated network architecture.",
  },
  {
    icon: Building2,
    title: "Growing Infrastructure Needs",
    description:
      "Expanding teams, locations and applications require IT infrastructure that can adapt to changing requirements.",
  },
];

const deliverySteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We discuss your business objectives, existing infrastructure, technical challenges and project requirements.",
    icon: Search,
  },
  {
    number: "02",
    title: "Assess",
    description:
      "We review the current environment, connectivity requirements, infrastructure gaps and technical constraints.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Design",
    description:
      "We develop a suitable architecture and recommend an approach based on your operational and scalability needs.",
    icon: DraftingCompass,
  },
  {
    number: "04",
    title: "Implement",
    description:
      "We support the agreed project execution, technical coordination and infrastructure deployment activities.",
    icon: Wrench,
  },
  {
    number: "05",
    title: "Optimize",
    description:
      "We review infrastructure performance and identify opportunities for improvements and ongoing support.",
    icon: Gauge,
  },
];

const faqs = [
  {
    question: "What IT and network infrastructure services does Mithra TechNet provide?",
    answer:
      "Mithra TechNet provides infrastructure consulting, network architecture, network design, SD-WAN planning, cloud and hybrid networking, network security, routing and switching, wireless solutions, data center networking, monitoring, managed IT support and IT procurement assistance.",
  },
  {
    question: "Does Mithra TechNet provide network consulting in Hyderabad?",
    answer:
      "Yes. Mithra TechNet is based in Hyderabad and offers IT infrastructure and network consulting services for businesses. Contact the team to discuss your location and project requirements.",
  },
  {
    question: "Can you help plan a new enterprise network?",
    answer:
      "Yes. Network planning can include requirements assessment, network topology, connectivity design, security considerations, capacity planning and recommendations for future expansion.",
  },
  {
    question: "Do you support existing IT infrastructure?",
    answer:
      "Support requirements can include infrastructure reviews, network troubleshooting, performance assessment, maintenance planning and technical assistance. The scope can be discussed based on your environment.",
  },
  {
    question: "Can you help with cloud and hybrid network connectivity?",
    answer:
      "Yes. Cloud and hybrid networking services focus on planning connectivity between cloud platforms, on-premises infrastructure and distributed business locations.",
  },
  {
    question: "How can I request an IT infrastructure consultation?",
    answer:
      "You can contact Mithra TechNet by phone or email. Share your business requirements, current infrastructure details and project objectives to start a discussion.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "IT and Network Infrastructure Services by Mithra TechNet",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: `https://mithratechnet.com/services/${service.slug}`,
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0B1D38] text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/services-enterprise-network.png"
            alt="Enterprise network infrastructure and IT systems"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07172D] via-[#0B1D38]/95 to-[#0B1D38]/70" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 md:py-32">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-400/10 px-4 py-2 text-sm font-semibold text-orange-300">
              <Network size={16} />
              IT INFRASTRUCTURE & NETWORK SERVICES
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Enterprise IT & Network Infrastructure Services
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Build a more reliable technology environment with structured IT
              infrastructure planning, network architecture, connectivity,
              security and technical support from Mithra TechNet.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Requirements
                <ArrowRight size={18} />
              </Link>

              <a
                href="#service-list"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Services
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-orange-400" size={17} />
                Infrastructure Planning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-orange-400" size={17} />
                Network Architecture
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-orange-400" size={17} />
                Technical Support
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute -inset-5 rounded-3xl border border-orange-400/20" />
            <div className="relative rounded-2xl border border-white/10 bg-[#102B59]/80 p-8 shadow-2xl backdrop-blur-sm">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Infrastructure focus</p>
                  <h2 className="mt-1 text-xl font-semibold">
                    Connected Business Systems
                  </h2>
                </div>
                <Network className="text-orange-400" size={32} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Server, title: "IT Infrastructure" },
                  { icon: ShieldCheck, title: "Network Security" },
                  { icon: Cloud, title: "Cloud Networking" },
                  { icon: Wifi, title: "Wireless Systems" },
                  { icon: Database, title: "Data Centers" },
                  { icon: Activity, title: "Network Monitoring" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-orange-400/50 hover:bg-white/10"
                  >
                    <item.icon className="mb-4 text-orange-400" size={26} />
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-orange-400/20 bg-orange-400/10 p-4">
                <p className="text-sm leading-6 text-orange-100">
                  Technology planning focused on connectivity, security,
                  operational requirements and future growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#F07813]">
              What We Do
            </p>
            <h2 className="text-3xl font-bold leading-tight text-[#0B1D38] md:text-5xl">
              Technology infrastructure built around your business needs
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-600">
              Business operations depend on reliable networks, connected
              systems and well-planned IT infrastructure. Mithra TechNet helps
              organizations understand their technology requirements and
              identify suitable infrastructure solutions.
            </p>
            <p className="mt-5 leading-8 text-slate-600">
              From network architecture and cloud connectivity to security,
              monitoring and IT support, our services address different
              stages of the infrastructure lifecycle. Each engagement starts
              with understanding the existing environment and the outcomes
              your business needs.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#F07813] hover:text-[#0B1D38]"
            >
              Talk to Our Team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* BUSINESS CHALLENGES */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#F07813]">
              Infrastructure Challenges
            </p>
            <h2 className="text-3xl font-bold text-[#0B1D38] md:text-4xl">
              Address the technology challenges affecting your operations
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Different organizations face different infrastructure
              challenges. The right technical approach starts with identifying
              the problem and understanding its impact on business operations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {challenges.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B1D38] text-orange-400">
                  <item.icon size={27} />
                </div>
                <p className="mb-3 text-sm font-bold text-orange-500">
                  CHALLENGE 0{index + 1}
                </p>
                <h3 className="text-xl font-bold text-[#0B1D38]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE LIST */}
      <section
        id="service-list"
        className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:px-10 md:py-24"
      >
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#F07813]">
              Our Technical Capabilities
            </p>
            <h2 className="text-3xl font-bold text-[#0B1D38] md:text-5xl">
              Explore our IT and network services
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Explore individual service areas to understand the technical
              scope, key capabilities and infrastructure considerations
              involved in each solution.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 font-bold text-[#F07813] hover:text-[#0B1D38]"
          >
            Request a Consultation <ArrowRight size={18} />
          </Link>
        </div>

        <div className="space-y-4">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-orange-300 hover:shadow-lg md:grid-cols-[90px_1fr_auto] md:items-center md:p-8"
            >
              <div className="flex items-center gap-4 md:block">
                <span className="text-3xl font-bold text-slate-200 transition group-hover:text-orange-400">
                  {service.number}
                </span>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B1D38] text-orange-400 md:mt-4">
                  <service.icon size={27} />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0B1D38] md:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
                  {service.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600"
                    >
                      {capability}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/services/${service.slug}`}
                aria-label={`Explore ${service.title}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-[#0B1D38] transition group-hover:border-[#F07813] group-hover:bg-[#F07813] group-hover:text-white"
              >
                <ArrowUpRight size={22} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="bg-[#0B1D38] py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Our Approach
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">
              A structured approach to IT infrastructure projects
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Every infrastructure project has different technical and
              operational requirements. Our approach provides a clear
              framework for understanding, planning and addressing those
              requirements.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {deliverySteps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-orange-400/50 hover:bg-white/10"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-bold text-orange-400">
                    {step.number}
                  </span>
                  <step.icon size={27} className="text-slate-300" />
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MITHRA */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#F07813]">
              Why Mithra TechNet
            </p>
            <h2 className="text-3xl font-bold leading-tight text-[#0B1D38] md:text-5xl">
              A practical approach to enterprise technology requirements
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Selecting IT infrastructure requires more than choosing
              equipment or technology. Businesses need solutions that fit
              their existing environment, operational requirements and
              long-term plans.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Mithra TechNet focuses on understanding these requirements and
              helping businesses identify appropriate infrastructure,
              networking and support approaches.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Network,
                title: "Network-focused planning",
                description:
                  "Infrastructure decisions based on connectivity and business requirements.",
              },
              {
                icon: ShieldCheck,
                title: "Security considerations",
                description:
                  "Attention to network access, segmentation and infrastructure security.",
              },
              {
                icon: Layers3,
                title: "Scalable architecture",
                description:
                  "Planning with future capacity and changing business needs in mind.",
              },
              {
                icon: Headphones,
                title: "Technical assistance",
                description:
                  "Support discussions around infrastructure operations and troubleshooting.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 p-6 transition hover:border-orange-300 hover:shadow-md"
              >
                <item.icon className="mb-5 text-[#F07813]" size={30} />
                <h3 className="font-bold text-[#0B1D38]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION / LOCAL SEO */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-[1fr_auto] md:items-center md:px-10">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#F07813]">
              Based in Hyderabad
            </p>
            <h2 className="text-2xl font-bold text-[#0B1D38] md:text-3xl">
              IT infrastructure and network consulting in Hyderabad
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate-600">
              Mithra TechNet works with businesses looking for IT
              infrastructure planning, enterprise networking, cloud
              connectivity, network security and technical support. Contact
              our Hyderabad team to discuss your project requirements.
            </p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <MapPin size={17} className="text-[#F07813]" />
                Puppalaguda, Manikonda, Hyderabad
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1D38] px-7 py-4 font-semibold text-white transition hover:bg-[#F07813]"
          >
            Contact Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-24">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#F07813]">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl font-bold text-[#0B1D38] md:text-4xl">
            Questions about our IT services
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Find answers to common questions about infrastructure consulting,
            network services and technical support.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-slate-200 bg-white p-6 open:border-orange-300"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-[#0B1D38]">
                <span>
                  <span className="mr-3 text-orange-500">
                    0{index + 1}
                  </span>
                  {faq.question}
                </span>
                <span className="text-2xl text-orange-500 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-5 border-t border-slate-100 pt-5 text-sm leading-8 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0B1D38] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Start a Conversation
          </p>
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">
            Looking for the right IT infrastructure solution?
          </h2>
          <p className="mt-6 leading-8 text-slate-300">
            Tell us about your network, infrastructure or technical support
            requirements. Our team can help you discuss the next steps.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F07813] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Contact Mithra TechNet <ArrowRight size={18} />
            </Link>

            <a
              href="tel:+919059120655 "
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <Phone size={18} /> Call Us
            </a>
          </div>

          <a
            href="mailto:info@mithratechnet.com"
            className="mt-7 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-orange-400"
          >
            <Mail size={16} /> info@mithratechnet.com
          </a>
        </div>
      </section>

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
