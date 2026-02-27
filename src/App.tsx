/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Shield, Target, Award, ArrowRight, Menu, X, 
  CheckCircle2, Users, Box, Ruler, Cpu, 
  Accessibility, Briefcase, ShoppingBag 
} from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

type Page = "home" | "kitchen" | "bathroom" | "cabinets" | "about";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navLinks = [
    { id: "home", label: "The Standard" },
    { id: "kitchen", label: "Kitchens" },
    { id: "bathroom", label: "Bathrooms" },
    { id: "cabinets", label: "Cabinets" },
    { id: "about", label: "About Us" },
  ];

  const Layout = ({ children }: { children: ReactNode }) => (
    <div className="min-h-screen flex flex-col font-display">
      <nav className="fixed w-full z-50 bg-brand-pink text-royal-blue border-b border-royal-blue/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => setCurrentPage("home")}
            className="text-xl font-bold tracking-widest-plus uppercase text-left"
          >
            Freedom <span className="text-royal-blue">Flooring</span>
          </button>
          
          <div className="hidden md:flex space-x-12 text-xs font-semibold tracking-widest uppercase">
            {navLinks.map(link => (
              <button 
                key={link.id}
                onClick={() => setCurrentPage(link.id as Page)}
                className={`hover:text-white transition-colors ${currentPage === link.id ? 'text-white' : ''}`}
              >
                {link.label}
              </button>
            ))}
            <button className="bg-royal-blue text-white px-6 py-2 hover:bg-white hover:text-royal-blue transition-colors">
              Inquire
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-brand-pink border-b border-royal-blue/10 px-6 py-8 flex flex-col space-y-6 text-xs font-semibold tracking-widest uppercase"
            >
              {navLinks.map(link => (
                <button 
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id as Page);
                    setIsMenuOpen(false);
                  }}
                  className="text-left"
                >
                  {link.label}
                </button>
              ))}
              <button className="text-royal-blue text-left">Inquire</button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-brand-pink border-t border-royal-blue/10 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-royal-blue text-xs font-bold tracking-widest uppercase">
            © 2026 Freedom Flooring & Interiors. All Rights Reserved.
          </div>
          <div className="flex space-x-8 text-royal-blue/40 text-[10px] font-bold tracking-widest uppercase">
            <button onClick={() => setCurrentPage("home")} className="hover:text-royal-blue transition-colors">The Standard</button>
            <button className="hover:text-white transition-colors">Privacy</button>
            <button className="hover:text-white transition-colors">Terms</button>
          </div>
        </div>
      </footer>
    </div>
  );

  if (currentPage === "home") {
    return (
      <Layout>
        {/* Truth 1: Visualization Over Transaction */}
        <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-royal-blue">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
              alt="Luxury Kitchen Render" 
              className="w-full h-full object-cover opacity-40 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                Visualization Over Transaction
              </div>
              <h1 className="text-white text-6xl md:text-8xl font-black tracking-tight leading-[0.9] uppercase mb-8">
                See It Before <br />
                <span className="text-brand-pink">You Buy It.</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl mb-10 leading-relaxed">
                We don't sell boxes of tile. We sell the finished vision. Our 3D Interactive Protocol eliminates remodeling anxiety by allowing you to adjust every detail digitally before a single dollar is spent on materials.
              </p>
              <button 
                onClick={() => setCurrentPage("kitchen")}
                className="bg-brand-pink text-royal-blue px-12 py-6 text-sm font-bold tracking-widest uppercase hover:bg-white transition-all flex items-center group"
              >
                Experience The Render <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Truth 2: High-End Material Supply (Not Installation) */}
        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                  Material Authority
                </div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  The Source For <br />
                  <span className="text-brand-pink">Top-Tier Surfaces.</span>
                </h2>
                <p className="text-royal-blue/70 text-xl font-medium mb-8 leading-relaxed">
                  Freedom Flooring & Interiors is a premier material provider and design house. We curate the absolute best in Hardwood, LVP, Quartz, and Custom Cabinetry.
                </p>
                <div className="bg-brand-pink/10 p-8 border-l-4 border-brand-pink mb-10">
                  <p className="text-royal-blue font-bold uppercase tracking-widest text-xs mb-2">Important Disclosure</p>
                  <p className="text-royal-blue/80 text-sm italic">
                    While we are the authority on material supply and design, installation services are not included. We provide a verified network of local experts to execute our designs to the Freedom Standard.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {["Exotic Quartz", "Artisan Hardwood", "Custom Cabinetry", "Premium Granite"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <ShoppingBag className="text-brand-pink" size={20} />
                      <span className="text-royal-blue font-bold uppercase tracking-widest text-xs">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" alt="Materials" className="aspect-[3/4] object-cover border-4 border-brand-pink" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1536376074432-bc42fa45c170?auto=format&fit=crop&q=80&w=600" alt="Showroom" className="aspect-[3/4] object-cover mt-12 border-4 border-royal-blue" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </section>

        {/* Truth 3: Woman-Owned Personal Mastery */}
        <section className="bg-brand-pink py-24 md:py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-[4/5] bg-royal-blue overflow-hidden border-8 border-white shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                    alt="Dawn Leeser" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="text-royal-blue text-sm font-bold tracking-widest-plus uppercase mb-6">
                  Personal Mastery
                </div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  Boutique Vision. <br />
                  <span className="text-white">Absolute Command.</span>
                </h2>
                <p className="text-royal-blue/80 text-lg font-medium leading-relaxed mb-8">
                  We are not a big-box store. We are a personalized design instrument led by Dawn Leeser. Every project is a boutique experience, guided by a decade of personal mastery and a veteran-led commitment to discipline.
                </p>
                <button 
                  onClick={() => setCurrentPage("about")}
                  className="bg-royal-blue text-white px-12 py-6 text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-royal-blue transition-all"
                >
                  Meet The Founder
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Truth 4: Inclusive & Functional Luxury */}
        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                Inclusive Elegance
              </div>
              <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase mb-6">
                Functional <span className="text-brand-pink">Luxury.</span>
              </h2>
              <p className="text-royal-blue/60 text-xl font-medium max-w-3xl mx-auto">
                Luxury should solve life's problems. We specialize in "Inclusive Elegance"—designs that are as accessible as they are beautiful.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-12 bg-brand-pink/5 border border-brand-pink/20 group hover:bg-royal-blue transition-all duration-500">
                <Accessibility className="text-brand-pink mb-8 group-hover:text-white transition-colors" size={48} />
                <h3 className="text-2xl font-black uppercase tracking-tight mb-6 group-hover:text-white transition-colors">ADA-Compatible <br />Mastery</h3>
                <p className="text-royal-blue/70 group-hover:text-white/70 transition-colors leading-relaxed">
                  We engineer cabinetry and layouts that accommodate aging-in-place and accessibility requirements without sacrificing a single ounce of high-end aesthetic.
                </p>
              </div>
              <div className="p-12 bg-brand-pink/5 border border-brand-pink/20 group hover:bg-royal-blue transition-all duration-500">
                <Cpu className="text-brand-pink mb-8 group-hover:text-white transition-colors" size={48} />
                <h3 className="text-2xl font-black uppercase tracking-tight mb-6 group-hover:text-white transition-colors">Smart <br />Integration</h3>
                <p className="text-royal-blue/70 group-hover:text-white/70 transition-colors leading-relaxed">
                  Our designs solve for the future. We integrate technology and ergonomic flow to ensure your space remains functional for decades to come.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Truth 5: Professional Partnership (B2B) */}
        <section className="bg-royal-blue py-24 md:py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                  Industry Professionals
                </div>
                <h2 className="text-white text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  The Trade <br />
                  <span className="text-brand-pink">Logistics Partner.</span>
                </h2>
                <p className="text-white/80 text-lg font-medium leading-relaxed mb-8">
                  We are the reliable backbone for contractors and designers. Our Industry Professionals Program offers wholesale pricing and 3D support to help you sell more jobs and execute with zero errors.
                </p>
                <div className="space-y-4 mb-10">
                  {[
                    "Wholesale Trade Pricing",
                    "3D Rendering Sales Support",
                    "Priority Material Logistics",
                    "Dedicated Trade Concierge"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Briefcase className="text-brand-pink" size={20} />
                      <span className="text-white font-bold uppercase tracking-widest text-xs">{item}</span>
                    </div>
                  ))}
                </div>
                <button className="bg-brand-pink text-royal-blue px-12 py-6 text-sm font-bold tracking-widest uppercase hover:bg-white transition-all">
                  Join The Trade Program
                </button>
              </div>
              <div className="relative">
                <div className="aspect-video bg-white/10 backdrop-blur-sm p-12 border border-white/20">
                  <div className="text-brand-pink text-6xl font-black mb-4 uppercase">B2B</div>
                  <div className="text-white text-xl font-bold uppercase tracking-widest">Trade Mastery</div>
                  <div className="mt-8 h-1 w-full bg-brand-pink"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (currentPage === "bathroom") {
    return (
      <Layout>
        {/* Bathroom Page Content */}
        <section className="relative h-[70vh] flex items-center pt-20 overflow-hidden bg-royal-blue">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" 
              alt="Luxury Bathroom" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                Master Bath Sanctuaries
              </div>
              <h1 className="text-white text-6xl md:text-8xl font-black tracking-tight leading-[0.9] uppercase mb-8">
                Precision <br />
                <span className="text-brand-pink">Sanctuaries.</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl mb-10 leading-relaxed">
                We don't just remodel bathrooms; we engineer private retreats. Our 3D Design-to-Build protocol ensures that every tile, fixture, and flow is mathematically perfect before a single tool is lifted.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="aspect-video bg-royal-blue overflow-hidden border-8 border-brand-pink shadow-2xl relative">
                  <img 
                    src="https://images.unsplash.com/photo-1620626011761-9963d7b59a7a?auto=format&fit=crop&q=80&w=1000" 
                    alt="3D Bathroom Design" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-royal-blue/40 flex items-center justify-center">
                    <div className="bg-brand-pink text-royal-blue px-6 py-3 font-bold uppercase tracking-widest text-xs">
                      Virtual Precision Layer
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-pink flex items-center justify-center p-8 text-center hidden md:flex">
                  <div className="text-royal-blue">
                    <div className="text-4xl font-black mb-1">0%</div>
                    <div className="text-[10px] font-bold tracking-widest uppercase">Error Margin</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                  The Zero-Error Protocol
                </div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  Eliminating <br />
                  <span className="text-brand-pink">The Guesswork.</span>
                </h2>
                <div className="space-y-8 text-lg font-medium text-royal-blue/80 leading-relaxed">
                  <p>
                    Bathroom remodeling is a game of millimeters. A misplaced drain or a miscalculated tile layout can compromise the entire aesthetic. Our 3D Design-to-Build process eliminates these variables.
                  </p>
                  <p>
                    We build your sanctuary virtually before we touch your home. You will walk through your new master bath in high-resolution detail, verifying every material choice and structural integration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bathroom Authority Grid */}
        <section className="bg-brand-pink py-24 md:py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase mb-6">
                The Bathroom <span className="text-white">Authority.</span>
              </h2>
              <div className="w-24 h-2 bg-royal-blue mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-royal-blue/20 border border-royal-blue/20">
              {[
                { 
                  icon: <Target size={48} />, 
                  title: "Spatial Optimization", 
                  desc: "We maximize every square inch. Our 3D modeling ensures that flow and function are optimized for your specific lifestyle." 
                },
                { 
                  icon: <Shield size={48} />, 
                  title: "Waterproof Integrity", 
                  desc: "We don't just tile; we build wet-room systems designed for a lifetime. Our technical standards exceed all industry norms." 
                },
                { 
                  icon: <Award size={48} />, 
                  title: "Material Mastery", 
                  desc: "From book-matched stone to custom-engineered vanities, our material selection is curated for durability." 
                }
              ].map((item, i) => (
                <div key={i} className="bg-brand-pink p-12 group hover:bg-royal-blue transition-colors duration-500">
                  <div className="text-royal-blue group-hover:text-white transition-colors mb-8">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-6 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-royal-blue/80 group-hover:text-white/70 transition-colors leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (currentPage === "cabinets") {
    return (
      <Layout>
        {/* Cabinets Hero Section */}
        <section className="relative h-[70vh] flex items-center pt-20 overflow-hidden bg-royal-blue">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=2000" 
              alt="Luxury Cabinetry" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                Architectural Cabinetry & Storage
              </div>
              <h1 className="text-white text-6xl md:text-8xl font-black tracking-tight leading-[0.9] uppercase mb-8">
                Commanding <br />
                <span className="text-brand-pink">Storage.</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl mb-10 leading-relaxed">
                We don't just sell cabinets; we engineer storage systems. From custom-designed master closets to high-performance kitchen cabinetry, our selections are curated for those who demand precision and architectural discipline.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Cabinet Options Section */}
        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                The Cabinet Arsenal
              </div>
              <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase mb-6">
                Engineered <span className="text-brand-pink">Options.</span>
              </h2>
              <p className="text-royal-blue/60 text-xl font-medium max-w-3xl mx-auto">
                Our partnerships with top-tier brands like Bertch Cabinets allow us to deploy a wide range of styles, from modern minimalism to traditional warmth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  title: "Fully Custom Mastery",
                  desc: "Absolute freedom in design. We engineer every dimension, finish, and smart storage feature to reflect your specific lifestyle.",
                  icon: <Target className="text-brand-pink" size={40} />
                },
                {
                  title: "Semi-Custom Precision",
                  desc: "The perfect balance of practical engineering and high-end aesthetics. Built to last and tailored to your space.",
                  icon: <Ruler className="text-brand-pink" size={40} />
                },
                {
                  title: "Wholesale Logistics",
                  desc: "Direct access to premium cabinetry at wholesale pricing. Ideal for large-scale projects and cost-effective transformations without sacrificing quality.",
                  icon: <Box className="text-brand-pink" size={40} />
                }
              ].map((item, i) => (
                <div key={i} className="p-12 bg-brand-pink/5 border border-brand-pink/20 hover:bg-royal-blue group transition-all duration-500">
                  <div className="mb-8 group-hover:text-white transition-colors">{item.icon}</div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-6 group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="text-royal-blue/70 group-hover:text-white/70 transition-colors leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Inclusive Elegance Section */}
        <section className="bg-brand-pink py-24 md:py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="aspect-video bg-royal-blue overflow-hidden border-8 border-white shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=1000" 
                    alt="ADA Cabinetry" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div>
                <div className="text-royal-blue text-sm font-bold tracking-widest-plus uppercase mb-6">
                  Inclusive Elegance
                </div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  ADA-Compatible <br />
                  <span className="text-white">Cabinetry.</span>
                </h2>
                <p className="text-royal-blue/80 text-lg font-medium leading-relaxed mb-8">
                  Luxury must be functional. We specialize in cabinetry that accommodates aging-in-place and accessibility requirements without compromising on high-end design. Our engineering solves life's problems through "Inclusive Elegance."
                </p>
                <div className="space-y-4 mb-10">
                  {["Ergonomic Pull-Downs", "Lowered Workstations", "Smart Storage Access", "Universal Design Flow"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Accessibility className="text-royal-blue" size={20} />
                      <span className="text-royal-blue font-bold uppercase tracking-widest text-xs">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3D Protocol Section for Cabinets */}
        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                  The 3D Cabinet Protocol
                </div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  Visualize <br />
                  <span className="text-brand-pink">Before You Build.</span>
                </h2>
                <p className="text-royal-blue/70 text-xl font-medium mb-8 leading-relaxed">
                  Our 3D Interactive Protocol allows you to walk through your new kitchen or closet virtually. Adjust door styles, finishes, and hardware digitally to ensure absolute satisfaction before any materials are ordered.
                </p>
                <button 
                  onClick={() => setCurrentPage("kitchen")}
                  className="bg-royal-blue text-white px-12 py-6 text-sm font-bold tracking-widest uppercase hover:bg-brand-pink hover:text-royal-blue transition-all"
                >
                  Start Your 3D Consultation
                </button>
              </div>
              <div className="relative">
                <div className="aspect-square bg-brand-pink p-1 border-8 border-royal-blue shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=1000" 
                    alt="3D Cabinet Render" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (currentPage === "kitchen") {
    return (
      <Layout>
        {/* Kitchen Page Content */}
        <section className="relative h-[70vh] flex items-center pt-20 overflow-hidden bg-royal-blue">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=2000" 
              alt="Modern Architectural Kitchen" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                Kitchen Remodeling Excellence
              </div>
              <h1 className="text-white text-6xl md:text-8xl font-black tracking-tight leading-[0.9] uppercase mb-8">
                Kitchens Engineered <br />
                <span className="text-brand-pink">For Perfection.</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl mb-10 leading-relaxed">
                We eliminate remodeling anxiety through mathematical certainty. Our 3D Design-to-Build process ensures every measurement is verified before the first hammer swing.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  The 3D <br />
                  <span className="text-brand-pink">Design-to-Build</span> <br />
                  Protocol.
                </h2>
                <p className="text-royal-blue/70 text-xl font-medium mb-8 leading-relaxed">
                  Most contractors "figure it out" on-site. We solve every structural, aesthetic, and functional challenge in a virtual environment first.
                </p>
                <div className="space-y-6">
                  {[
                    { title: "Zero-Error Modeling", desc: "Every cabinet, appliance, and utility line is mapped to the millimeter." },
                    { title: "Material Visualization", desc: "Experience your stone, wood, and metal selections in high-fidelity 3D." },
                    { title: "Structural Validation", desc: "We identify load-bearing and plumbing constraints before demolition begins." }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="mt-1 bg-brand-pink p-1 border border-royal-blue/20">
                        <CheckCircle2 className="text-royal-blue" size={20} />
                      </div>
                      <div>
                        <h4 className="text-royal-blue font-black uppercase tracking-tight text-sm mb-1">{item.title}</h4>
                        <p className="text-royal-blue/60 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-video bg-brand-pink overflow-hidden border-8 border-royal-blue shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=1000" 
                    alt="3D Kitchen Rendering" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (currentPage === "about") {
    return (
      <Layout>
        {/* About Page Content */}
        <section className="relative h-[70vh] flex items-center pt-20 overflow-hidden bg-royal-blue">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
              alt="Showroom" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                The Authority in San Marcos
              </div>
              <h1 className="text-white text-6xl md:text-8xl font-black tracking-tight leading-[0.9] uppercase mb-8">
                Commanding <br />
                <span className="text-brand-pink">Excellence.</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl mb-10 leading-relaxed">
                Freedom Flooring & Interiors is not a choice for the undecided. We are the definitive partner for homeowners who demand architectural discipline and uncompromising quality.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="aspect-[4/5] bg-royal-blue overflow-hidden border-8 border-brand-pink shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                    alt="Dawn Leeser" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-pink flex items-center justify-center p-8 text-center hidden md:flex">
                  <div className="text-royal-blue">
                    <div className="text-4xl font-black mb-1">10+</div>
                    <div className="text-[10px] font-bold tracking-widest uppercase">Years of Command</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-brand-pink text-sm font-bold tracking-widest-plus uppercase mb-6">
                  Meet The Founder
                </div>
                <h2 className="text-royal-blue text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] mb-10">
                  Dawn Leeser: <br />
                  <span className="text-brand-pink">The Standard Bearer.</span>
                </h2>
                <div className="space-y-8 text-lg font-medium text-royal-blue/80 leading-relaxed">
                  <p>
                    For over a decade, Dawn Leeser has dictated the terms of high-end home design in Southern California. As the force behind Freedom Flooring & Interiors, she has transformed the industry's "best guesses" into a rigorous protocol of precision.
                  </p>
                  <p>
                    Leading a veteran-led, woman-owned enterprise, Dawn brings a unique fusion of military discipline and architectural vision to every project. We do not merely "assist" with your remodel; we command the process from the first 3D render to the final surface foundation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return null;
}
