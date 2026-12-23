import About from "./components/About";
import Capabilities from "./components/Capabilities";
import CompanyProfile from "./components/CompanyProfile";
import ContactCTA from "./components/ContactCTA";
import FAQ from "./components/FAQ";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import WorkProcess from "./components/WorkProcess";



export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <Hero />

      {/* About Mithratechnet */}
      <About />
    <CompanyProfile />
      {/* Our IT Services */}
      <Services />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Technical Capabilities */}
      <Capabilities />

      {/* Our Work Process */}
      <WorkProcess />

      {/* Industries We Serve */}
      <Industries />

      {/* Frequently Asked Questions */}
      <FAQ />

      {/* Contact CTA */}
      <ContactCTA />
    </main>
  );
}
