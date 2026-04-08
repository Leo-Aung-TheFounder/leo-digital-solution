import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Menu, X, Globe, Smartphone, PenTool } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const navLinks = [
  { label: "Our Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "About Us", href: "#agency" },
  { label: "Contact Us", href: "#contact" },
];

export function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-white text-black min-h-screen overflow-hidden selection:bg-[hsl(220,80%,50%)] selection:text-white font-sans">

      {/* Navbar */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 relative z-50">
            <img src="/__mockup/images/logo-icon2.png" alt="LEO Digital Solution" className="h-10 w-auto" />
            <span className="font-['Syne'] font-bold text-xl tracking-tight uppercase">Leo Digital Solution</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="relative group overflow-hidden">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">{label}</span>
                <span className="absolute top-0 left-0 inline-block transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-[hsl(0,84%,60%)]">{label}</span>
              </a>
            ))}
            <Button className="rounded-full bg-black text-white hover:bg-[hsl(0,84%,60%)] transition-colors px-8 h-12 uppercase tracking-wider text-xs font-bold">
              Let's Talk
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at top right)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black text-white z-40 flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-8 text-4xl font-['Syne'] font-bold uppercase">
              {navLinks.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-[hsl(220,80%,50%)] transition-colors"
                >
                  {label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
        {/* Background image — parallax only, kept very subtle */}
        <motion.div className="absolute inset-0 z-0" style={{ y }}>
          <img src="/__mockup/images/hero-bg.png" alt="" className="w-full h-full object-cover opacity-[0.07]" />
        </motion.div>
        {/* White overlay to guarantee text legibility */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/95 via-white/80 to-white/60 pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-5xl"
          >
            <div className="overflow-hidden mb-6">
              <motion.div variants={fadeUp} className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-[hsl(0,84%,60%)]">
                <span className="w-12 h-[2px] bg-[hsl(0,84%,60%)]"></span>
                Digital Innovation Agency
              </motion.div>
            </div>

            <h1 className="font-['Syne'] font-extrabold text-[12vw] leading-[0.85] tracking-tighter uppercase mb-8">
              <div className="overflow-hidden">
                <motion.span variants={fadeUp} className="block text-black hover:text-[hsl(220,80%,50%)] transition-colors duration-500">We Build</motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span variants={fadeUp} className="block text-black hover:text-[hsl(140,70%,45%)] transition-colors duration-500">Digital</motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span variants={fadeUp} className="block text-black hover:text-[hsl(45,90%,50%)] transition-colors duration-500">Futures.</motion.span>
              </div>
            </h1>

            <motion.div variants={fadeUp} className="flex flex-col md:flex-row items-start md:items-center gap-8 mt-12">
              <p className="text-xl md:text-2xl font-medium max-w-2xl text-zinc-600 leading-snug">
                LEO DIGITAL SOLUTION is your strategic technology partner — delivering cutting-edge web platforms, mobile applications, and AI-powered products that transform businesses worldwide.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
              <Button
                asChild
                className="group inline-flex items-center gap-3 rounded-full bg-black text-white hover:bg-[hsl(220,80%,50%)] transition-all duration-300 px-10 h-14 uppercase tracking-widest text-sm font-bold"
              >
                <a href="#work">
                  View Our Work
                  <ArrowRight className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform duration-300" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20 bg-white border-y border-zinc-100 overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-400"
          >
            <span className="w-8 h-[1px] bg-zinc-300" />
            Trusted By Leading Startups
            <span className="w-8 h-[1px] bg-zinc-300" />
          </motion.div>
        </div>

        {/* Infinite scrolling marquee */}
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex shrink-0 gap-16 items-center pr-16"
          >
            {[
              "CURI", "The Mix By Su", "The Mix Essential", "ShweNote",
              "CURI", "The Mix By Su", "The Mix Essential", "ShweNote",
              "CURI", "The Mix By Su", "The Mix Essential", "ShweNote",
              "CURI", "The Mix By Su", "The Mix Essential", "ShweNote",
            ].map((name, i) => (
              <div
                key={i}
                className="shrink-0 flex items-center justify-center px-10 py-4 opacity-40 hover:opacity-90 transition-all duration-300 cursor-default"
              >
                <span className="font-['Syne'] font-extrabold text-2xl md:text-3xl tracking-tight text-zinc-800 uppercase whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="expertise" className="py-32 bg-zinc-50 relative">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          >
            <div>
              <div className="text-[hsl(220,80%,50%)] font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-4">
                <span className="w-8 h-[2px] bg-[hsl(220,80%,50%)]"></span>
                What We Do
              </div>
              <h2 className="font-['Syne'] text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
                Services Built<br/>for the Future
              </h2>
            </div>
            <p className="max-w-md text-zinc-600 text-lg">
              We deliver end-to-end digital solutions that drive growth and command attention in a crowded market.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                icon: Globe,
                color: "text-[hsl(0,84%,60%)]",
                desc: "High-performance, scalable web applications built with modern frameworks and rigorous engineering."
              },
              {
                title: "Mobile Apps",
                icon: Smartphone,
                color: "text-[hsl(220,80%,50%)]",
                desc: "Native and cross-platform mobile apps that users love to engage with daily. iOS and Android development with a focus on performance and reliability."
              },
              {
                title: "UI/UX Design",
                icon: PenTool,
                color: "text-[hsl(140,70%,45%)]",
                desc: "Crafting interfaces that blend aesthetic brilliance with intuitive user journeys. Research-driven design that converts visitors into loyal customers."
              }
            ].map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group p-8 bg-white border border-zinc-100 hover:border-black transition-colors duration-300 flex flex-col items-start"
              >
                <div className={`mb-8 p-4 bg-zinc-50 group-hover:bg-black group-hover:text-white transition-colors duration-300 ${service.color}`}>
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold font-['Syne'] uppercase mb-4">{service.title}</h3>
                <p className="text-zinc-500 flex-grow">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-32 bg-black text-white selection:bg-[hsl(0,84%,60%)]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div>
              <div className="text-[hsl(140,70%,45%)] font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-4">
                <span className="w-8 h-[2px] bg-[hsl(140,70%,45%)]"></span>
                Selected Work
              </div>
              <h2 className="font-['Syne'] text-5xl md:text-8xl font-bold uppercase tracking-tighter leading-none">
                Featured<br/>Projects
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-24">
            {[
              { name: "CURI", cat: "Mobile App / UI Design / Mobile Dev", img: "/__mockup/images/portfolio-1.png", color: "hover:text-[hsl(220,80%,50%)]" },
              { name: "The Mix By Su", cat: "Ecommerce / Web Dev", img: "/__mockup/images/portfolio-2.png", color: "hover:text-[hsl(0,84%,60%)]" },
              { name: "The Mix Essential", cat: "Ecommerce / UI Design / Web Dev / Mobile Dev", img: "/__mockup/images/portfolio-3.png", color: "hover:text-[hsl(45,90%,50%)]" },
            ].map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden mb-8 relative">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="aspect-[16/9] md:aspect-[21/9] bg-zinc-900"
                  >
                    <img src={project.img} alt={project.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-8">
                  <h3 className={`font-['Syne'] text-4xl md:text-6xl font-bold uppercase tracking-tighter transition-colors duration-300 ${project.color}`}>
                    {project.name}
                  </h3>
                  <div className="text-zinc-500 font-medium uppercase tracking-widest text-sm">
                    {project.cat}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Manifesto Section */}
      <section id="agency" className="py-32 md:py-48 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-200px" }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="text-[hsl(45,90%,50%)] font-bold text-sm uppercase tracking-widest mb-12 flex items-center justify-center gap-4">
              <span className="w-8 h-[2px] bg-[hsl(45,90%,50%)]"></span>
              The Manifesto
              <span className="w-8 h-[2px] bg-[hsl(45,90%,50%)]"></span>
            </div>

            <h2 className="font-['Syne'] text-4xl md:text-7xl font-bold uppercase tracking-tighter leading-[1.1] mb-12">
              We believe in the power of <span className="text-[hsl(0,84%,60%)]">bold ideas</span> executed with <span className="text-[hsl(220,80%,50%)]">ruthless precision</span>.
            </h2>

            <div className="text-xl md:text-2xl text-zinc-600 font-medium max-w-3xl mx-auto leading-relaxed space-y-6">
              <p>
                LEO DIGITAL SOLUTION was founded with a singular mission: to bridge the gap between visionary ideas and powerful digital realities. Like the lion — bold, strategic, and unstoppable — we approach every project with fierce dedication.
              </p>
              <p>
                Our team of engineers, designers, and strategists has delivered 100+ projects across fintech, e-commerce, education and enterprise sectors.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-black text-white relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="font-['Syne'] text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-none mb-8">
                Let's<br/>Talk
              </h2>
              <p className="text-xl text-zinc-400 mb-12 max-w-md">
                Ready to push boundaries? Tell us about your project and let's build something extraordinary together.
              </p>

              <div className="space-y-6 text-lg font-medium">
                <a href="mailto:info@leodigitalsolution.com" className="block hover:text-[hsl(0,84%,60%)] transition-colors">
                  info@leodigitalsolution.com
                </a>
                <div className="space-y-1">
                  <p>+959 777 222 307</p>
                  <p>+959 422 489 875</p>
                </div>
                <p className="text-zinc-500 text-base">Y37-312, Star City Housing, Thanlyin, Yangon.</p>
              </div>
            </div>

            <div className="bg-zinc-900 p-8 md:p-12">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Name</label>
                  <Input className="bg-transparent border-0 border-b border-zinc-700 rounded-none px-0 py-4 text-xl focus-visible:ring-0 focus-visible:border-white transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Email</label>
                  <Input type="email" className="bg-transparent border-0 border-b border-zinc-700 rounded-none px-0 py-4 text-xl focus-visible:ring-0 focus-visible:border-[hsl(220,80%,50%)] transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Project Details</label>
                  <Textarea className="bg-transparent border-0 border-b border-zinc-700 rounded-none px-0 py-4 text-xl focus-visible:ring-0 focus-visible:border-[hsl(140,70%,45%)] transition-colors min-h-[120px] resize-none" placeholder="Tell us about your goals..." />
                </div>
                <Button className="w-full bg-white text-black hover:bg-[hsl(45,90%,50%)] h-16 text-lg font-bold uppercase tracking-widest mt-8">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Our Partners Grid Section */}
      <section id="our-partners" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
              Our Partners
            </h2>
            <p className="text-zinc-500 text-lg max-w-md mx-auto">
              Proud to work alongside innovative startups and brands making a real impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { name: "CURI", sub: "Mobile App" },
              { name: "The Mix By Su", sub: "E-commerce" },
              { name: "The Mix Essential", sub: "Web & Mobile" },
              { name: "ShweNote", sub: "Digital Platform" },
            ].map((partner, i) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center gap-4 group"
              >
                {/* Logo badge card */}
                <div className="w-full aspect-square border border-zinc-200 rounded-xl flex items-center justify-center bg-zinc-50 group-hover:border-zinc-400 group-hover:bg-white transition-all duration-300 p-6 grayscale group-hover:grayscale-0">
                  <div className="text-center">
                    <div className="w-10 h-[2px] bg-zinc-300 mx-auto mb-3 group-hover:bg-black transition-colors duration-300" />
                    <span className="font-['Syne'] font-extrabold text-sm md:text-base leading-tight text-zinc-700 group-hover:text-black transition-colors duration-300 uppercase tracking-wide">
                      {partner.name}
                    </span>
                    <div className="w-10 h-[2px] bg-zinc-300 mx-auto mt-3 group-hover:bg-black transition-colors duration-300" />
                  </div>
                </div>
                {/* Label */}
                <div className="text-center">
                  <p className="text-sm font-semibold text-zinc-700 font-['Syne']">{partner.name}</p>
                  <p className="text-xs text-zinc-400 uppercase tracking-widest mt-0.5">{partner.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-zinc-500 py-12 border-t border-zinc-900">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <img src="/__mockup/images/logo-icon2.png" alt="LEO" className="h-10 w-auto" />
            <span className="font-['Syne'] font-bold text-white uppercase tracking-wider">Leo Digital Solution</span>
          </div>
          <div className="text-sm">
            © 2025 Leo Digital Solution.
          </div>
        </div>
      </footer>

    </div>
  );
}
