import React, { useEffect, useState, useRef } from "react";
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
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-white text-black min-h-screen overflow-hidden selection:bg-[hsl(220,80%,50%)] selection:text-white font-sans">
      {/* Navbar */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 relative z-50">
            <img src="/__mockup/images/logo.png" alt="LEO Digital Solution" className="h-10 w-auto" />
            <span className="font-['Syne'] font-bold text-xl tracking-tight uppercase">Leo Digital</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
            {["Work", "Expertise", "Agency", "Insights"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="relative group overflow-hidden">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">{item}</span>
                <span className="absolute top-0 left-0 inline-block transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-[hsl(0,84%,60%)]">{item}</span>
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
              {["Work", "Expertise", "Agency", "Insights", "Contact"].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-[hsl(220,80%,50%)] transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
        {/* Background image — parallax only, kept very subtle */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y }}
        >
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
              <p className="text-xl md:text-2xl font-medium max-w-xl text-zinc-600 leading-tight">
                Bold engineering meets award-winning design. We transform complex problems into elegant digital experiences.
              </p>
              
              <Button className="group rounded-full bg-black text-white hover:bg-[hsl(220,80%,50%)] transition-all duration-300 w-20 h-20 p-0 flex items-center justify-center shrink-0">
                <ArrowRight className="w-8 h-8 group-hover:rotate-[-45deg] transition-transform duration-300" />
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-6 lg:left-12 flex items-center gap-4 text-xs font-bold uppercase tracking-widest"
        >
          <div className="w-[1px] h-12 bg-black/20 overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-full bg-black"
            />
          </div>
          <span className="origin-left rotate-[-90deg] translate-y-[-24px]">Scroll</span>
        </motion.div>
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
            Trusted By Leading Companies
            <span className="w-8 h-[1px] bg-zinc-300" />
          </motion.div>
        </div>

        {/* Infinite scrolling marquee */}
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
            className="flex shrink-0 gap-16 items-center pr-16"
          >
            {[
              "Google", "Microsoft", "Amazon", "Shopify", "Stripe",
              "Figma", "Notion", "Vercel", "Atlassian", "HubSpot",
              "Google", "Microsoft", "Amazon", "Shopify", "Stripe",
              "Figma", "Notion", "Vercel", "Atlassian", "HubSpot",
            ].map((name, i) => (
              <div
                key={i}
                className="shrink-0 flex items-center justify-center px-8 py-4 grayscale opacity-40 hover:opacity-80 hover:grayscale-0 transition-all duration-300 cursor-default"
              >
                <span className="font-['Syne'] font-extrabold text-xl md:text-2xl tracking-tight text-zinc-800 uppercase whitespace-nowrap">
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
                Our Expertise
              </div>
              <h2 className="font-['Syne'] text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
                Capabilities
              </h2>
            </div>
            <p className="max-w-md text-zinc-600 text-lg">
              We deliver end-to-end digital solutions that drive growth and command attention in a crowded market.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Web Development", icon: Globe, color: "text-[hsl(0,84%,60%)]", desc: "High-performance, scalable web applications built with modern frameworks and rigorous engineering." },
              { title: "Mobile Apps", icon: Smartphone, color: "text-[hsl(220,80%,50%)]", desc: "Native and cross-platform mobile experiences that users love to engage with daily." },
              { title: "UI/UX Design", icon: PenTool, color: "text-[hsl(140,70%,45%)]", desc: "Award-winning interfaces that blend aesthetic brilliance with intuitive user journeys." }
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
              { name: "Fintech Mobile Bank", cat: "Mobile App / UI Design", img: "/__mockup/images/portfolio-1.png", color: "hover:text-[hsl(220,80%,50%)]" },
              { name: "Vanguard Fashion", cat: "Ecommerce / Web Dev", img: "/__mockup/images/portfolio-2.png", color: "hover:text-[hsl(0,84%,60%)]" },
              { name: "Nexus Analytics", cat: "Dashboard / SaaS", img: "/__mockup/images/portfolio-3.png", color: "hover:text-[hsl(45,90%,50%)]" },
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
                  <div>
                    <h3 className={`font-['Syne'] text-4xl md:text-6xl font-bold uppercase tracking-tighter transition-colors duration-300 ${project.color}`}>
                      {project.name}
                    </h3>
                  </div>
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
            
            <p className="text-xl md:text-2xl text-zinc-600 font-medium max-w-2xl mx-auto leading-relaxed">
              We are a collective of engineers, designers, and strategists. We don't just build websites; we engineer digital ecosystems that define industry leaders.
            </p>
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
                <a href="mailto:hello@leodigital.com" className="block hover:text-[hsl(0,84%,60%)] transition-colors">hello@leodigital.com</a>
                <p>+1 (555) 123-4567</p>
                <p className="text-zinc-500 text-base">San Francisco • New York • London</p>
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

      {/* Footer */}
      <footer className="bg-black text-zinc-500 py-12 border-t border-zinc-900">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <img src="/__mockup/images/logo-transparent.png" alt="LEO" className="h-8 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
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