import React from "react";

// Import all sections
import HeroSection from "./HeroSection";
import AboutMe from "./AboutMe";
import Skills from "./Skills";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Testimonials from "./Testimonials";
import Blog from "./Blog";
import Contact from "./Contact";
import Footer from "./Footer";

// Define props for TemplateA (these will come from your form data)
interface TemplateAProps {
  data: {
    hero: {
      name: string;
      title: string;
      tagline: string;
      profileImage: string;
    };
    about: {
      bio: string;
      email: string;
      phone: string;
      location: string;
      socials: { platform: string; link: string }[];
    };
    skills: string[];
    services: { title: string; description: string }[];
    portfolio: { title: string; image: string; description: string }[];
    testimonials: { quote: string; client: string }[];
    blog: { title: string; summary: string }[];
    contact: {
      message: string;
      email: string;
      phone: string;
    };
  };
}

const TemplateA: React.FC<TemplateAProps> = ({ data }) => {
  return (
    <div className="templateA">
      {/* Hero Section */}
      <HeroSection {...data.hero} />

      {/* About Me */}
      <AboutMe {...data.about} />

      {/* Skills */}
      <Skills skills={data.skills} />

      {/* Services */}
      <Services services={data.services} />

      {/* Portfolio */}
      <Portfolio projects={data.portfolio} />

      {/* Testimonials */}
      <Testimonials testimonials={data.testimonials} />

      {/* Blog */}
      <Blog posts={data.blog} />

      {/* Contact */}
      <Contact {...data.contact} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TemplateA;
