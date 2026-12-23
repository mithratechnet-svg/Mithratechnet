
const siteUrl = "https://mithratechnet.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Mithratechnet",
  legalName: "Mithratechnet",
  url: siteUrl,
  logo: `${siteUrl}/images/mithratechnet-logo.png`,
  image: `${siteUrl}/images/mithratechnet-logo.png`,
  description:
    "Mithratechnet provides IT infrastructure consulting, network architecture, network security, cloud and hybrid networking, data center networking, and managed IT support.",
  email: "info@mithratechnet.com",
  telephone: "+91 9059120655 ",

  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Sai Pradeepika Residency, Plot 98, 99, Flat 302, Sri Balaji Nagar Colony, Street No. 5, Puppalaguda - Manikonda",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500089",
    addressCountry: "IN",
  },

  knowsAbout: [
    "Infrastructure Consulting",
    "Network Consulting and Architecture",
    "Network Design and Implementation",
    "SD-WAN Solutions",
    "Cloud and Hybrid Networking",
    "Network Security",
    "Routing and Switching",
    "Wireless and Wi-Fi Solutions",
    "Data Center Networking",
    "Network Monitoring and Optimization",
    "Managed IT and Network Support",
    "IT and Network Procurement",
  ],

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91 9059120655 ",
    email: "info@mithratechnet.com",
    contactType: "sales",
    availableLanguage: ["English"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Mithratechnet",
  url: siteUrl,
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
  inLanguage: "en-IN",
};

export default function StructuredData() {
  const schemas = [organizationSchema, websiteSchema];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
