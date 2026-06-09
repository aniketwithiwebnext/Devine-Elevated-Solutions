import React, { useState, useEffect } from "react";
import { 
  Hammer, 
  Home, 
  Briefcase, 
  Key, 
  Wrench, 
  ShieldAlert, 
  Compass, 
  CalendarCheck, 
  UsersRound, 
  Eye, 
  Sliders, 
  DollarSign, 
  Handshake, 
  BarChart3, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronUp, 
  Menu, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Building2,
  Calendar,
  Clock
} from "lucide-react";

import { SERVICES_DATA, PROPERTY_MANAGEMENT_FEATURES, PROJECTS_DATA, TESTIMONIALS_DATA } from "./data";
import { Project, Service } from "./types";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import ThreeCanvas from "./components/ThreeCanvas";
import AIChatbot from "./components/AIChatbot";
import EstimateModal from "./components/EstimateModal";

export default function App() {
  // Navigation & tabs
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Modals & triggers
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>("");

  // Scroll visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Before & After Gallery filter
  const [portfolioFilter, setPortfolioFilter] = useState<string>("All");

  // Local contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    interest: "General Construction"
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeTab = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const triggerEstimateWithService = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    setIsEstimateOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: "", email: "", phone: "", message: "", interest: "General Construction" });
    }, 5000);
  };

  // Helper mapping icon string to active Lucide Component
  const renderServiceIcon = (iconName: string, className = "w-6 h-6") => {
    switch (iconName) {
      case "Hammer": return <Hammer className={className} />;
      case "Home": return <Home className={className} />;
      case "Briefcase": return <Briefcase className={className} />;
      case "Key": return <Key className={className} />;
      case "Wrench": return <Wrench className={className} />;
      case "ShieldAlert": return <ShieldAlert className={className} />;
      case "Compass": return <Compass className={className} />;
      case "CalendarCheck": return <CalendarCheck className={className} />;
      case "UsersRound": return <UsersRound className={className} />;
      case "Eye": return <Eye className={className} />;
      case "Sliders": return <Sliders className={className} />;
      case "DollarSign": return <DollarSign className={className} />;
      case "Handshake": return <Handshake className={className} />;
      case "BarChart3": return <BarChart3 className={className} />;
      default: return <Hammer className={className} />;
    }
  };

  // SEO Rich markup or hidden keywords for meta crawling optimization (Columbia MD tags)
  const seoPhrases = [
    "Construction Company Columbia MD",
    "Property Management Columbia MD",
    "Home Renovation Columbia MD",
    "Commercial Construction Maryland",
    "Property Maintenance Services Maryland",
    "Residential Contractor Columbia MD"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] text-gray-800 selection:bg-[#C9A227] selection:text-slate-950">
      
      {/* Hidden SEO Indexing Compliance Tagging */}
      <div className="sr-only">
        <h1>Divine Elevated Solution - {seoPhrases.join(" • ")}</h1>
        <p>Premium architectural home builders, office updates, tenant management, and handyman diagnostics in Columbia Maryland, Howard County, MD.</p>
      </div>

      {/* TOP NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 w-full bg-white border-b-4 border-[#C9A227] shadow-sm h-20 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            
            {/* Brand Logo & Name */}
            <div 
              onClick={() => changeTab("home")} 
              className="flex items-center gap-3 cursor-pointer group"
              id="brand-logo"
            >
              <div className="w-10 h-10 bg-[#0F2D52] rounded-sm flex items-center justify-center border-b-2 border-[#C9A227] transition group-hover:scale-105">
                <Sparkles className="w-5 h-5 text-[#C9A227]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="block font-display font-black text-xl tracking-tighter leading-none text-[#0F2D52] group-hover:text-[#C9A227] transition">
                  DIVINE <span className="text-[#C9A227]">ELEVATED</span>
                </span>
                <span className="block font-sans text-[9px] tracking-[0.25em] text-[#0F2D52]/80 font-bold uppercase mt-1">
                  Solution • Columbia MD
                </span>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center gap-6" id="desktop-nav">
              {[
                { id: "home", label: "Home" },
                { id: "services", label: "Services" },
                { id: "management", label: "Property Management" },
                { id: "portfolio", label: "Portfolio" },
                { id: "about", label: "About" },
                { id: "contact", label: "Contact" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => changeTab(tab.id)}
                  className={`pb-1 font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer border-b-2 ${
                    activeTab === tab.id
                      ? "text-[#0F2D52] border-[#C9A227]"
                      : "text-[#0F2D52]/80 border-transparent hover:text-[#C9A227]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Header Right Call Details & CTAs */}
            <div className="hidden lg:flex items-center gap-6">
              <button
                onClick={() => setIsEstimateOpen(true)}
                className="bg-[#0F2D52] text-white px-5 py-2 rounded-sm font-display text-xs font-bold uppercase tracking-wider hover:bg-black transition-all cursor-pointer"
              >
                Free Estimate
              </button>
              
              <div className="flex flex-col items-end border-l pl-6 border-gray-200">
                <a href="tel:6673910084" className="text-[#C9A227] text-base font-bold leading-none hover:underline">
                  667-391-0084
                </a>
                <span className="text-[9px] opacity-60 uppercase text-[#0F2D52] font-semibold mt-1">
                  Columbia, Maryland
                </span>
              </div>
            </div>

            {/* Mobile menu trigger */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#0F2D52] hover:text-[#C9A227] p-2"
                id="mobile-menu-trigger"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#C9A227] p-4 space-y-2 shadow-lg" id="mobile-nav">
            {[
              { id: "home", label: "Home" },
              { id: "services", label: "Services" },
              { id: "management", label: "Property Management" },
              { id: "portfolio", label: "Portfolio" },
              { id: "about", label: "About" },
              { id: "contact", label: "Contact" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => changeTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-none font-display text-xs font-bold uppercase tracking-wider ${
                  activeTab === tab.id
                    ? "bg-[#C9A227] text-slate-950 border-l-4 border-[#0F2D52]"
                    : "text-[#0F2D52]/80 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-200 flex flex-col gap-2">
              <a 
                href="tel:6673910084" 
                className="flex items-center justify-center gap-2 font-mono text-xs font-bold text-white bg-[#0F2D52] py-3 rounded-none"
              >
                <Phone className="w-4 h-4 text-[#C9A227]" />
                Call 667-391-0084
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsEstimateOpen(true);
                }}
                className="w-full bg-[#C9A227] text-slate-950 font-display text-xs font-bold py-3 rounded-none text-center shadow"
              >
                Request Free Estimate
              </button>
            </div>
          </div>
        )}
      </header>

      {/* QUICK FLOATING ESTIMATE RIBBON */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-30 hidden md:block">
        <button
          onClick={() => setIsEstimateOpen(true)}
          className="bg-[#C9A227] text-slate-950 font-display font-medium text-xs tracking-wider uppercase py-3.5 px-3 rounded-r-2xl shadow-2xl transition duration-300 hover:bg-slate-950 hover:text-white border-y border-r border-[#C9A227]/50 [writing-mode:vertical-lr] cursor-pointer"
        >
          ✨ Request Free Estimate
        </button>
      </div>

      {/* PRIMARY VIEWS SWITCHER */}
      <main className="flex-grow">
        
        {/* ======================================= */}
        {/* TAB 1: HOME PAGE                        */}
        {/* ======================================= */}
        {activeTab === "home" && (
          <section id="section-home">
            
            {/* HERO SECTION - CLEAN MINIMALISM ACCENTS */}
            <div className="relative bg-white border-b-2 border-gray-200">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
                
                {/* Hero Left: Spacious Minimal Layout Column */}
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center md:gap-8 gap-5 bg-white relative">
                  {/* Absolute Minimal Gold Bar Accent (from the guide!) */}
                  <div className="absolute top-10 left-8 sm:left-12 lg:left-16 w-24 h-1 bg-[#C9A227]"></div>

                  <div className="space-y-4 pt-4 text-left">
                    <span className="block font-mono text-[10px] tracking-[0.2em] font-bold text-[#C9A227] uppercase">
                      Columbia, Maryland • Licensed & Insured
                    </span>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-[#0F2D52] leading-[1.1] tracking-tight">
                      Building Excellence.<br />
                      <span className="text-[#C9A227]">Managing Properties.</span><br />
                      Delivering Results.
                    </h2>
                    <p className="text-sm sm:text-base text-[#0F2D52]/80 max-w-xl leading-relaxed">
                      Divine Elevated Solution is Columbia's premium full-service contractor and property management partner. We craft beautiful renovations and maintain residential & commercial spaces with master efficiency.
                    </p>
                  </div>

                  {/* High Contrast Clean Minimalism Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <button
                      onClick={() => setIsEstimateOpen(true)}
                      className="bg-[#0F2D52] text-white px-8 py-4.5 rounded-sm font-display font-bold uppercase tracking-widest text-xs shadow-md hover:bg-black transition-all cursor-pointer text-center"
                    >
                      Request a Free Estimate
                    </button>
                    
                    <a
                      href="tel:6673910084"
                      className="border-2 border-[#0F2D52] text-[#0F2D52] px-8 py-4.5 rounded-sm font-display font-bold uppercase tracking-widest text-xs hover:bg-[#0F2D52] hover:text-white transition-all text-center flex items-center justify-center gap-2"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Desk</span>
                    </a>
                  </div>

                  {/* Minimalist Stats Table (from the guide!) */}
                  <div className="mt-4 grid grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                    <div className="flex flex-col text-left">
                      <span className="text-3xl font-display font-bold text-[#C9A227]">15+</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-60 text-[#0F2D52]">Years Experience</span>
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-3xl font-display font-bold text-[#C9A227]">500+</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-60 text-[#0F2D52]">Projects Done</span>
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-3xl font-display font-bold text-[#C9A227]">100%</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-60 text-[#0F2D52]">Satisfaction</span>
                    </div>
                  </div>
                </div>

                {/* Hero Right: Solid Navy Container with Interactive 3D Model & Metadata overlay (from the guide!) */}
                <div className="lg:col-span-5 bg-[#0F2D52] relative overflow-hidden flex flex-col justify-between p-8 sm:p-12 min-h-[400px]">
                  {/* Subtle vector background overlay */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:20px_20px] z-0"></div>
                  
                  {/* Interactive Three.js model inside */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <div className="w-full h-full max-w-sm max-h-sm opacity-90">
                      <ThreeCanvas />
                    </div>
                  </div>

                  {/* Content Overlays - Top block */}
                  <div className="relative z-20 self-end text-right bg-[#0F2D52]/40 backdrop-blur-sm p-4 border-r-2 border-[#C9A227]">
                    <span className="font-mono text-[9px] text-[#C9A227] tracking-widest uppercase font-bold">MODELLING CORE</span>
                  </div>

                  {/* Content Overlays - Bottom block */}
                  <div className="relative z-20 text-white text-left self-stretch">
                    <div className="bg-[#C9A227] w-12 h-1 mb-4"></div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display mb-2 text-white">Columbia's Trusted Partner</h3>
                    <p className="text-xs leading-relaxed opacity-80 mb-6 max-w-sm text-gray-200">
                      Licensed and insured experts dedicated to high-quality craftsmanship, integrity, and efficiency in every square foot we manage or build.
                    </p>
                    
                    {/* Micro details layout (from the guide!) */}
                    <div className="flex flex-col gap-2.5 text-xs font-mono opacity-70 border-t border-white/10 pt-4">
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span>Email Address</span>
                        <span className="text-gray-100 font-semibold">e.harr0827@gmail.com</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span>Service Range</span>
                        <span className="text-gray-100 font-semibold">Howard County & statewide MD</span>
                      </div>
                      <div className="flex justify-between pb-1">
                        <span>Operations Status</span>
                        <span className="text-emerald-400 font-bold uppercase tracking-widest">Available For Projects</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* BRIEF COMPANY INTRODUCTION */}
            <div className="py-16 bg-white border-b border-gray-100">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                <span className="text-xs font-mono text-[#C9A227] uppercase tracking-widest font-bold">
                  About Divine Elevated Solution
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F2D52] tracking-tight">
                  Columbia Maryland's Full-cycle Property Solutions Provider
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
                  Founded on principles of absolute structural integrity and landlord operational peace of mind, Divine Elevated Solution bridges the gap between expert construction and high-performance property management. From general construction and handyman repairs to tenant placement, Inspections, and capital renovations, we deliver state-of-the-art results for homeowners and busy commercial investors.
                </p>
                <div className="pt-3">
                  <button
                    onClick={() => changeTab("about")}
                    className="text-[#C9A227] hover:text-[#0F2D52] text-xs font-display font-bold uppercase tracking-wider flex items-center gap-1.5 mx-auto"
                  >
                    <span>Read our values & history</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* FEATURED SERVICES SUMMARY GRID */}
            <div className="py-20 bg-gray-50 border-y border-gray-200 relative">
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                
                <div className="text-center space-y-3">
                  <span className="text-xs font-mono text-[#C9A227] tracking-widest uppercase font-bold">
                    Divine Excellence In Action
                  </span>
                  <h3 className="text-3xl font-display font-black text-[#0F2D52] uppercase tracking-tight">
                    Our Professional Services
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                    Custom tailored for homeowners, realtors, local institutions, and commercial landlords throughout regional Maryland.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SERVICES_DATA.slice(0, 4).map((srv) => (
                    <div 
                      key={srv.id}
                      className="bg-white rounded-none p-6 border border-gray-200 hover:border-[#C9A227] transition-all group flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        {/* Icon sphere */}
                        <div className="w-10 h-10 rounded-none bg-[#0F2D52] flex items-center justify-center text-[#C9A227] mb-4 group-hover:scale-105 transition">
                          {renderServiceIcon(srv.icon)}
                        </div>
                        <h4 className="text-lg font-display font-bold text-[#0F2D52] mb-2">
                          {srv.title}
                        </h4>
                        <p className="text-gray-600 text-xs leading-relaxed mb-4">
                          {srv.shortDesc}
                        </p>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={() => {
                            changeTab("services");
                          }}
                          className="text-[#C9A227] text-xs font-display font-bold uppercase tracking-widest flex items-center gap-1 hover:underline"
                        >
                          <span>Explore Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-4">
                  <button
                    onClick={() => changeTab("services")}
                    className="bg-[#0F2D52] hover:bg-black text-white px-8 py-4 rounded-none font-display text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow"
                  >
                    View All 8 Specializations
                  </button>
                </div>

              </div>
            </div>

            {/* PORTFOLIO SHOWCASE MINIMAP / PREVIEW */}
            <div className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center space-y-2">
                  <span className="text-xs font-mono text-[#C9A227] uppercase tracking-widest font-bold">
                    Interactive Portfolio Spotlight
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F2D52] uppercase tracking-tight">
                    High-End Renovations In Columbia, MD
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto">
                    Drag the interactive gold slider knob below to visualize how Divine Elevated Solution remodels outdated structures into luxury spaces.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left: Beautiful Before/After Slider */}
                  <BeforeAfterSlider 
                    beforeImg={PROJECTS_DATA[0].beforeImg}
                    afterImg={PROJECTS_DATA[0].afterImg}
                    beforeLabel="Before: Outdated 1980s Layout"
                    afterLabel="After: Divine Custom Remodel"
                  />

                  {/* Right: Detailed contextual text */}
                  <div className="space-y-6 text-left">
                    <span className="bg-[#0F2D52] text-white text-[10px] px-2.5 py-1 rounded-none font-mono font-bold tracking-widest uppercase">
                      CASE STUDY: Columbia MD Kitchen
                    </span>
                    <h4 className="text-xl sm:text-2xl font-display font-black text-gray-900">
                      Gourmet Open-Concept Kitchen Redesign
                    </h4>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      This Columbia home featured a closed-off load-bearing masonry block wall, restricting interaction. Our architectural structural engineers designed standard steel beams fitment, extracted the masonry wall safely, laid premium oak planks, and fit luxury golden hardware cabinets.
                    </p>
                    
                    <ul className="space-y-2.5 text-xs text-gray-700">
                      <li className="flex items-center gap-2 font-medium">
                        <span className="text-[#C9A227] text-lg">✓</span> Structural Load-bearing steel reinforcement setup
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <span className="text-[#C9A227] text-lg">✓</span> Gold fixtures paired with custom quartz overhang profiles
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <span className="text-[#C9A227] text-lg">✓</span> Fully permitted and completed in 21 business days
                      </li>
                    </ul>

                    <div className="pt-2">
                      <button
                        onClick={() => changeTab("portfolio")}
                        className="bg-[#0F2D52] hover:bg-black text-white font-display text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-none transition"
                      >
                        Explore More Projects
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* WHY CHOOSE DIVINE ELEVATED */}
            <div className="py-20 bg-gray-50 border-t border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center space-y-2">
                  <span className="text-xs font-mono text-[#C9A227] uppercase tracking-widest font-bold">
                    Divine Standard of Trust
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F2D52] uppercase tracking-tight">
                    Why Choose Divine Elevated Solution?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
                    We guard your investment framework, delivering results on-time and with flawless professionalism.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  {[
                    {
                      label: "Superior Local Standards",
                      desc: "Constructing and managing exclusively around Columbia and broader Maryland. We know regional climate, zoning permitting rules, and tenant ordinance laws intimately.",
                      ic: <ShieldCheck className="w-8 h-8 text-[#C9A227]" />
                    },
                    {
                      label: "Single-Source Coordination",
                      desc: "Why stress with separate painters, property managers, and framing crews? Divine provides a single accountable executive manager for all home and landlord requirements.",
                      ic: <Sliders className="w-8 h-8 text-[#C9A227]" />
                    },
                    {
                      label: "Transparent Gold Flat-Rates",
                      desc: "No billing surprises, unannounced hourly cost creep, or hidden invoice lines. Everything is detailed upfront, transparently reported, and authorized.",
                      ic: <DollarSign className="w-8 h-8 text-[#C9A227]" />
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-none shadow-sm border border-gray-200 space-y-4">
                      <div className="w-14 h-14 bg-[#0F2D52]/10 rounded-none flex items-center justify-center">
                        {item.ic}
                      </div>
                      <h4 className="text-lg font-display font-bold text-gray-900">{item.label}</h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* TESTIMONIALS SLIDER SECTION */}
            <div className="py-20 bg-white border-y border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center space-y-2">
                  <span className="text-xs font-mono text-[#C9A227] uppercase tracking-widest font-bold">
                    Client Success Stories
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F2D52] uppercase tracking-tight">
                    Highly Rated By Columbia Landlords & Homeowners
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  {TESTIMONIALS_DATA.map((test) => (
                    <div 
                      key={test.id}
                      className="bg-gray-50 border border-gray-200 p-8 rounded-none relative shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex gap-1 mb-4">
                        {[...Array(test.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-[#C9A227] fill-[#C9A227]" />
                        ))}
                      </div>
                      <p className="text-gray-700 italic text-xs sm:text-sm leading-relaxed mb-6">
                        "{test.text}"
                      </p>
                      <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                        <div>
                          <h4 className="font-display font-bold text-gray-900 text-sm">{test.author}</h4>
                          <span className="text-[10px] text-gray-500 font-mono font-bold tracking-wider uppercase block">{test.role}</span>
                        </div>
                        <span className="bg-[#0F2D52]/10 text-[#0F2D52] text-[9px] font-mono px-2 py-1 rounded-none border border-[#0F2D52]/20 font-bold uppercase tracking-widest">
                          {test.projectType}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* LEAD GENERATION BANNER CALL TO ACTION */}
            <div className="bg-[#0F2D52] py-20 text-white text-center border-y-4 border-[#C9A227] relative">
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:24px_24px]"></div>
              
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative text-center">
                <h4 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
                  Let's Elevate Your Property Performance
                </h4>
                <div className="w-12 h-1 bg-[#C9A227] mx-auto"></div>
                <p className="text-gray-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                  Protect your home structure, improve your lease valuation, or schedule preventative maintenance around Columbia, MD today. Our estimate reports are 100% free with no obligation.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsEstimateOpen(true)}
                    className="bg-[#C9A227] text-slate-950 font-display text-xs font-bold uppercase tracking-widest py-4 px-10 rounded-none hover:bg-white hover:text-slate-950 transition duration-300 shadow-xl cursor-pointer"
                  >
                    Fill Proposal Form
                  </button>
                </div>
              </div>
            </div>

          </section>
        )}

        {/* ======================================= */}
        {/* TAB 2: DETAILED SERVICES CHAPTERS       */}
        {/* ======================================= */}
        {activeTab === "services" && (
          <section id="section-services" className="py-16 space-y-16">
            
            {/* Page Header */}
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
              <span className="text-[#C9A227] font-mono text-xs font-bold uppercase tracking-widest bg-[#0F2D52]/10 px-3.5 py-1.5 rounded-full inline-block">
                Professional Scope
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight">
                Our Property & Construction Specializations
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Divine Elevated Solution executes custom, fully permitted renovations and responsive property operations maintenance in Columbia, MD. Explore the detailed scope, target advantages, and standard phases of our 8 core service categories.
              </p>
            </div>

            {/* Services detailing list */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              {SERVICES_DATA.map((srv, idx) => (
                <div 
                  key={srv.id} 
                  className={`bg-white rounded-none p-6 md:p-10 border border-gray-200 shadow-sm flex flex-col lg:flex-row gap-8 items-start relative ${
                    idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                  id={`service-detail-${srv.id}`}
                >
                  {/* Decorative gold index bubble */}
                  <div className="absolute top-4 right-4 text-gray-200 font-mono text-xl font-bold">
                    0{idx + 1}
                  </div>

                  {/* Left Column (Icon + Title + Desc) */}
                  <div className="flex-1 space-y-4 text-left">
                    <div className="w-12 h-12 bg-[#0F2D52] rounded-none flex items-center justify-center text-[#C9A227] shadow-md border-b-2 border-[#C9A227]">
                      {renderServiceIcon(srv.icon, "w-6 h-6")}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0F2D52] tracking-tight">
                      {srv.title}
                    </h3>
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                      {srv.longDesc}
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => triggerEstimateWithService(srv.title)}
                        className="bg-[#0F2D52] hover:bg-black text-white font-display text-[11px] font-bold tracking-widest uppercase px-6 py-4 rounded-none transition shadow cursor-pointer"
                      >
                        Request {srv.title} Estimate
                      </button>
                    </div>
                  </div>

                  {/* Divider line for desktop */}
                  <div className="hidden lg:block w-[1px] self-stretch bg-gray-100" />

                  {/* Right Column (Benefits + Phases) */}
                  <div className="flex-1 space-y-6 text-left">
                    
                    {/* Benefits Section */}
                    <div>
                      <h4 className="text-xs font-bold font-display uppercase tracking-widest text-[#C9A227] mb-2.5">
                        Key Strategic Benefits & Value
                      </h4>
                      <ul className="space-y-2">
                        {srv.benefits.map((ben, bidx) => (
                          <li key={bidx} className="text-xs text-gray-600 flex items-start gap-2">
                            <span className="text-[#C9A227] font-bold text-sm mt-[-2px]">✓</span>
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Timeline Phases Section */}
                    <div className="bg-gray-50 rounded-none p-5 border border-gray-200">
                      <h4 className="text-xs font-bold font-display uppercase tracking-widest text-[#0F2D52] mb-3 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#C9A227]" />
                        <span>Execution Phase Blueprint</span>
                      </h4>
                      <div className="grid grid-cols-2 gap-3.5">
                        {srv.process.map((proc, pidx) => (
                          <div key={pidx} className="space-y-0.5">
                            <span className="block font-mono text-[9px] text-[#C9A227] font-bold">
                              PHASE 0{pidx + 1}
                            </span>
                            <span className="block text-[11px] text-gray-700 font-semibold leading-tight">
                              {proc}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Bottom contact help note */}
            <div className="max-w-4xl mx-auto rounded-none bg-[#0F2D52] text-white p-8 border-b-4 border-[#C9A227] text-center space-y-4">
              <h4 className="text-lg font-display font-medium uppercase tracking-tight">Need immediate emergency repairs?</h4>
              <p className="text-xs text-gray-300 max-w-lg mx-auto">Our skilled handyman technicians are dispatched continuously across Columbia, MD region. Click to call our direct customer operations desk.</p>
              <div className="pt-2">
                <a href="tel:6673910084" className="inline-flex items-center gap-2 bg-[#C9A227] text-slate-950 font-display font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-none hover:bg-white hover:text-slate-950 transition">
                  <Phone className="w-4 h-4 text-slate-900" />
                  Call 667-391-0084 Now
                </a>
              </div>
            </div>

          </section>
        )}

        {/* ======================================= */}
        {/* TAB 3: PROPERTY MANAGEMENT SPOTLIGHT     */}
        {/* ======================================= */}
        {activeTab === "management" && (
          <section id="section-management" className="py-16 space-y-16">
            
            {/* Banner Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#0F2D52] rounded-none overflow-hidden border-b-4 border-[#C9A227] relative p-8 md:p-14 text-white shadow-lg text-left">
                
                {/* Visual grid watermark */}
                <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:20px_20px]"></div>

                <div className="max-w-3xl relative space-y-4">
                  <span className="text-[#C9A227] font-mono text-[10px] font-bold uppercase tracking-widest bg-black/40 px-3 py-1 rounded-none border border-[#C9A227]/30 inline-block">
                    Property Asset Maximization
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight uppercase leading-tight">
                    Hands-Off Management.<br />
                    Optimized Performance.
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
                    Divine Elevated Solution provides comprehensive landlord and multi-family coordination for property owners in Columbia, Maryland. We guard physical structure conditions, secure quality vetted tenants, manage legal compliance details, and deliver direct cash deposit transfers with transparent performance logging reports.
                  </p>
                  
                  <div className="pt-3 flex flex-wrap gap-3">
                    <button
                      onClick={() => triggerEstimateWithService("Property Management")}
                      className="bg-[#C9A227] hover:bg-white hover:text-slate-950 text-slate-950 font-display text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-none transition cursor-pointer"
                    >
                      Request Management Quote
                    </button>
                    <a
                      href="tel:6673910084"
                      className="bg-transparent text-white border border-gray-500 hover:border-[#C9A227] px-8 py-4 rounded-none font-display text-xs font-bold text-center transition tracking-widest uppercase"
                    >
                      Speak to a Coordinator
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* CORE MODULES DETAILED WALKTHROUGH */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center space-y-2">
                <span className="text-[#C9A227] font-mono text-xs font-bold uppercase tracking-widest bg-[#0F2D52]/10 px-3 py-1 inline-block">
                  Our Systemized Workflow
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-[#0F2D52] tracking-tight uppercase">
                  Comprehensive Landlord Safeguards
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm max-w-xl mx-auto">
                  How Divine Elevated Solution maintains real estate capital growth across the Maryland rental corridor.
                </p>
              </div>

              {/* Grid representation of features outlined in #4 guidelines */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROPERTY_MANAGEMENT_FEATURES.map((feat, idx) => (
                  <div key={idx} className="bg-white rounded-none p-8 border border-gray-200 shadow-sm space-y-4 text-left">
                    
                    {/* Visual Icon Header matching title */}
                    <div className="w-12 h-12 bg-[#0F2D52] rounded-none flex items-center justify-center border-b-2 border-[#C9A227] text-[#C9A227]">
                      {feat.title === "Vetted Tenant Placement" && <UsersRound className="w-5.5 h-5.5" />}
                      {feat.title === "Regular Inspections" && <Eye className="w-5.5 h-5.5" />}
                      {feat.title === "Maintenance Coordination" && <Sliders className="w-5.5 h-5.5" />}
                      {feat.title === "Sure-Pay Rent Collection" && <DollarSign className="w-5.5 h-5.5" />}
                      {feat.title === "Vendor Partnerships" && <Handshake className="w-5.5 h-5.5" />}
                      {feat.title === "Real-time Reporting" && <BarChart3 className="w-5.5 h-5.5" />}
                    </div>

                    <h4 className="text-lg font-display font-bold text-[#0F2D52]">
                      {feat.title}
                    </h4>
                    
                    <p className="text-[#C9A227] font-mono text-[9px] tracking-widest uppercase font-bold">
                      DIVINE PROPERTY STANDARD 
                    </p>

                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Ballpark Guideline for compliance */}
            <div className="max-w-3xl mx-auto bg-white rounded-none p-8 border border-gray-200 text-center space-y-4 shadow-sm">
              <h4 className="text-xs font-bold text-[#0F2D52] font-display uppercase tracking-widest text-[#C9A227]">
                Transparent Management Pricing Structure
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed max-w-xl mx-auto">
                We align perfectly with our owner partners: our simple fee scales is usually <strong>8% to 10%</strong> of gross monthly leases. No lease setup hidden fees, no onboarding billing, no marketing surcharges. We only make money when your property is successfully rented!
              </p>
              <div className="pt-1">
                <button
                  onClick={() => triggerEstimateWithService("Property Management")}
                  className="bg-[#0F2D52] hover:bg-black text-white font-display text-xs font-bold uppercase tracking-widest py-3 px-6 rounded-none transition cursor-pointer"
                >
                  Calculate Your Asset Fee
                </button>
              </div>
            </div>

          </section>
        )}

        {/* ======================================= */}
        {/* TAB 4: FILTERABLE PROJECT SHOWCASE      */}
        {/* ======================================= */}
        {activeTab === "portfolio" && (
          <section id="section-portfolio" className="py-16 space-y-12">
            
            {/* Header copy */}
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
              <span className="text-xs font-mono text-[#C9A227] tracking-widest uppercase font-bold bg-[#0F2D52]/10 px-3.5 py-1.5 rounded-none inline-block">
                Proof of Craftsmanship
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F2D52] uppercase tracking-tight">
                Our Columbia MD Project Gallery
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Divine Elevated Solution stands for uncompromising craftsmanship. Observe actual before-and-after projects across Howard County, featuring residential carpentry, commercial upgrades, and structural maintenance.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto px-4">
              {["All", "Residential", "Commercial", "Renovation", "Property Maintenance"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPortfolioFilter(cat)}
                  className={`px-4 py-2.5 rounded-none font-display text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                    portfolioFilter === cat
                      ? "bg-[#C9A227] text-slate-950 border border-[#C9A227]"
                      : "bg-[#0F2D52] text-white hover:bg-black"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Portfolio Cards Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROJECTS_DATA
                .filter((p) => portfolioFilter === "All" || p.category === portfolioFilter)
                .map((proj) => (
                  <div 
                    key={proj.id} 
                    className="bg-white rounded-none overflow-hidden shadow-sm border border-gray-250 flex flex-col hover:shadow-md transition duration-300"
                  >
                    {/* Slider element */}
                    <div className="p-4 bg-gray-50 border-b border-gray-200">
                      <BeforeAfterSlider 
                        beforeImg={proj.beforeImg} 
                        afterImg={proj.afterImg} 
                        beforeLabel="Before Restoration"
                        afterLabel="Divine Elevation"
                      />
                    </div>

                    {/* Metadata & Description */}
                    <div className="p-6 md:p-8 space-y-3 flex-grow flex flex-col justify-between text-left">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                          <span className="bg-[#0F2D52]/10 text-[#0F2D52] font-black px-2.5 py-1 rounded-none font-display uppercase tracking-widest text-[9px]">
                            {proj.category}
                          </span>
                          <span>Completed • {proj.completedYear}</span>
                        </div>
                        <h4 className="text-xl font-display font-bold text-[#0F2D52] tracking-tight">
                          {proj.title}
                        </h4>
                        <p className="text-gray-600 text-xs @lg:text-sm leading-relaxed">
                          {proj.desc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-gray-150 flex justify-between items-center text-xs">
                        <span className="text-gray-500 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
                          {proj.location}
                        </span>
                        <button
                          onClick={() => triggerEstimateWithService(proj.category)}
                          className="text-[#C9A227] hover:text-[#0F2D52] font-display font-bold uppercase tracking-widest text-[10px] transition cursor-pointer"
                        >
                          Request Similar Service
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

          </section>
        )}

        {/* ======================================= */}
        {/* TAB 5: ABOUT US CHAPTER                 */}
        {/* ======================================= */}
        {activeTab === "about" && (
          <section id="section-about" className="py-16 space-y-16">
            
            {/* Header Introduction */}
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
              <span className="text-xs font-mono text-[#C9A227] uppercase tracking-widest font-bold">
                Our Corporate DNA
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F2D52] uppercase tracking-tight">
                Our Story, Mission, & Core Values
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Divine Elevated Solution was chartered to deliver superior contracting results and property operations efficiency under a single trustworthy brand umbrella in Columbia, MD. 
              </p>
            </div>

            {/* Mission / Goal Statement */}
            <div className="max-w-5xl mx-auto px-4">
              <div className="bg-[#0F2D52] rounded-none overflow-hidden border-b-4 border-[#C9A227] relative text-white p-8 md:p-12 text-center space-y-4 shadow-md">
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-[#C9A227] uppercase tracking-wider">
                  Our Absolute Business Mission
                </h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-sans max-w-3xl mx-auto italic opacity-95">
                  "To elevate the build quality and biological health of residential and commercial spaces around Columbia Maryland, while structuring worry-free high-efficiency operations for property owners through master craftsmanship, unyielding transparency, and absolute integrity."
                </p>
              </div>
            </div>

            {/* Core Corporate Values */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <h3 className="text-xl sm:text-2xl font-display font-black text-[#0F2D52] text-center uppercase tracking-tight">
                Our Core Business Pillars
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    val: "Master Craftsmanship",
                    desc: "From framing structural elements to mending premium composite panels, we refuse to cut corners. Master structural integrity is our baseline requirement.",
                    idx: "01"
                  },
                  {
                    val: "Absolute Integrity",
                    desc: "No hidden invoice lines, no fake repair dispatches, and no late payments. We commit to absolute clarity across quotes, invoices, and lease summaries.",
                    idx: "02"
                  },
                  {
                    val: "Operational Efficiency",
                    desc: "Time is money for homeowners and realtors. We deploy modern logistics setups to wrap projects on-time and coordinate repair tickets rapidly.",
                    idx: "03"
                  },
                  {
                    val: "Customer-Centric Care",
                    desc: "We serve humans first. Our polite contractors and coordinators treat your residence with the utmost safety, cleanliness, and respect.",
                    idx: "04"
                  }
                ].map((v) => (
                  <div key={v.idx} className="bg-white p-6 rounded-none border border-gray-200 shadow-sm space-y-3 relative text-left">
                    <span className="text-[#C9A227] font-mono font-bold text-xs block">
                      VALUE {v.idx}
                    </span>
                    <h4 className="text-lg font-display font-bold text-[#0F2D52]">
                      {v.val}
                    </h4>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Commitment to Satisfaction */}
            <div className="max-w-3xl mx-auto text-center space-y-4 bg-white border border-gray-200 p-8 rounded-none shadow-sm">
              <h4 className="text-lg font-display font-black text-[#0F2D52] uppercase tracking-tight">Our Clean Air & Clean Workspace Promise</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Divine Elevated Solution ensures on-site staff maintain dust-containment sealing, regular HEPA vacuums, protective flooring overlays, and careful debris cleanup daily. Your comfort, security, and child safety are strictly guarded during active renovation processes.
              </p>
            </div>

          </section>
        )}

        {/* ======================================= */}
        {/* TAB 6: CONTACT INFORMATION & LEAD FORM  */}
        {/* ======================================= */}
        {activeTab === "contact" && (
          <section id="section-contact" className="py-16 space-y-16">
            
            {/* Header descriptions */}
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
              <span className="text-[#C9A227] font-mono text-xs font-bold uppercase tracking-widest bg-[#0F2D52]/10 px-3.5 py-1.5 rounded-none inline-block">
                Immediate Assistance
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F2D52] uppercase tracking-tight">
                Connect With Divine Elevated Solution Today
              </h2>
              <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                Need details on tenant vetted placement programs, kitchen renovations, or diagnostic handyman fixes? Drop us a prompt query below, or call our Columbia offices directly.
              </p>
            </div>

            {/* Master Grid: Info elements + Form */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 text-left">
              
              {/* Left Side: Phone + Email + Map card */}
              <div className="space-y-8">
                
                <div className="bg-[#0F2D52] rounded-none p-8 border-b-4 border-[#C9A227] text-white space-y-6 shadow-md">
                  
                  <h3 className="text-xl font-display font-bold text-[#C9A227] tracking-wider uppercase">
                    Columbia Maryland Operations Desk
                  </h3>

                  <div className="space-y-4">
                    {/* Phone */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-black/40 border border-[#C9A227]/30 rounded-none flex items-center justify-center text-[#C9A227] flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 uppercase font-mono tracking-widest">Hotline / Work Orders</span>
                        <a href="tel:6673910084" className="text-lg font-bold hover:text-[#C9A227] transition font-display">
                          667-391-0084
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-black/40 border border-[#C9A227]/30 rounded-none flex items-center justify-center text-[#C9A227] flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 uppercase font-mono tracking-widest">Electronic Inquiries</span>
                        <a href="mailto:e.harr0827@gmail.com" className="text-base sm:text-lg font-bold hover:text-[#C9A227] transition font-mono">
                          e.harr0827@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-black/40 border border-[#C9A227]/30 rounded-none flex items-center justify-center text-[#C9A227] flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 uppercase font-mono tracking-widest">Service Bounds</span>
                        <span className="text-sm font-semibold text-gray-200">
                          Columbia, Maryland & Howard County (regional MD coverage)
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#C9A227] font-mono leading-relaxed mt-4">
                    * We provide mobile estimations on location. Emergency maintenance coordination is active 24/7/365.
                  </p>
                </div>

                {/* VECTOR MAP ELEMENT (Styled Mock Map) */}
                <div className="bg-white rounded-none p-6 border border-gray-200 space-y-4 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-[#0F2D52] uppercase tracking-widest font-black">
                      Coverage Vector Mapping
                    </span>
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
                  </div>
                  
                  {/* Visual stylized micro representation of MD map */}
                  <div className="relative w-full h-[220px] bg-gray-50 rounded-none border border-gray-200 overflow-hidden flex items-center justify-center">
                    {/* Micro grid lines background */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#0F2D52_1px,transparent_1px),linear-gradient(to_bottom,#0F2D52_1px,transparent_1px)] [background-size:14px_14px]"></div>
                    
                    {/* Abstract road paths represented in graphic vectors */}
                    <svg className="absolute inset-0 w-full h-full text-indigo-950/20 stroke-[#C9A227]/30 stroke-[1.5px] pointer-events-none">
                      <path d="M0,50 Q150,120 300,80 T600,150" fill="none" />
                      <path d="M100,0 Q200,200 150,300" fill="none" />
                      <path d="M400,0 Q300,150 450,300" fill="none" strokeWidth="2.5" className="stroke-[#0F2D52]/10" />
                      {/* Howard County boundary circle */}
                      <circle cx="280" cy="140" r="85" fill="rgba(15, 45, 82, 0.05)" stroke="rgba(201, 162, 39, 0.2)" strokeDasharray="4" />
                    </svg>

                    {/* Central pointer knob */}
                    <div className="relative z-10 flex flex-col items-center gap-1 animate-bounce">
                      <div className="w-5 h-5 bg-[#C9A227] rounded-none border-2 border-[#0F2D52] flex items-center justify-center shadow-lg">
                        <span className="w-1.5 h-1.5 bg-slate-950 rounded-full"></span>
                      </div>
                      <span className="bg-[#0F2D52] text-[9px] font-mono font-bold text-white tracking-widest px-2 py-1 rounded-none border border-[#C9A227]/40 shadow-xl uppercase">
                        COLUMBIA, MD HEADQUARTERS
                      </span>
                    </div>

                    {/* Surrounding radar wave */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-none border border-[#C9A227]/20 animate-ping pointer-events-none"></div>

                    {/* Legend labels */}
                    <div className="absolute bottom-3 left-3 font-mono text-[8px] text-gray-500 space-y-0.5">
                      <p>Serving: Howard County, MD • Ellicott City • Laurel</p>
                      <p>Scale Ratio: 1 : Local Core</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Side: Contact / Lead Form */}
              <div className="bg-white rounded-none p-8 border border-gray-200 shadow-sm space-y-6">
                
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-black text-[#0F2D52] uppercase tracking-tight">
                    Business Inquiry Desk
                  </h3>
                  <p className="text-xs text-gray-500">
                    Send our design and management directors an instant message.
                  </p>
                </div>

                {contactSuccess ? (
                  <div className="bg-green-50 rounded-none p-6 border border-green-200 text-center space-y-3">
                    <span className="text-2xl">✓</span>
                    <h4 className="font-display font-bold text-green-900 text-sm uppercase tracking-wide">Inquiry Lodged Safely</h4>
                    <p className="text-xs text-green-700 leading-relaxed">
                      Thank you! Your information has been received. Our manager will check your details and reply shortly. If urgent, feel free to call us directly!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="e.g. Martha Stewart"
                          className="w-full bg-gray-50 border border-gray-200 rounded-none p-3.5 text-xs focus:ring-1 focus:ring-[#C9A227] focus:outline-none focus:border-[#C9A227] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="e.g. martha@domain.com"
                          className="w-full bg-gray-50 border border-gray-200 rounded-none p-3.5 text-xs focus:ring-1 focus:ring-[#C9A227] focus:outline-none focus:border-[#C9A227] transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          placeholder="e.g. 667-391-0084"
                          className="w-full bg-gray-50 border border-gray-200 rounded-none p-3.5 text-xs focus:ring-1 focus:ring-[#C9A227] focus:outline-none focus:border-[#C9A227] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                          Primary Interest *
                        </label>
                        <select
                          value={contactForm.interest}
                          onChange={(e) => setContactForm({ ...contactForm, interest: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-none p-3.5 text-xs focus:ring-1 focus:ring-[#C9A227] focus:outline-none focus:border-[#C9A227] transition text-gray-700 font-semibold"
                        >
                          <option>General Construction</option>
                          <option>Residential Remodeling</option>
                          <option>Commercial Renovations</option>
                          <option>Property Management Program</option>
                          <option>Property Maintenance Services</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                        Explain your property goals *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Please share dimensions, property types, timeline constraints or questions."
                        className="w-full bg-gray-50 border border-gray-200 rounded-none p-3.5 text-xs focus:ring-1 focus:ring-[#C9A227] focus:outline-none focus:border-[#C9A227] transition"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#0F2D52] hover:bg-black text-white font-display text-xs font-black uppercase tracking-widest py-4 rounded-none transition duration-300 shadow cursor-pointer text-center"
                    >
                      🚀 Send Divine Message
                    </button>

                  </form>
                )}

              </div>

            </div>

          </section>
        )}

      </main>

      {/* FOOTER SECTION FULFILLING REQ 8 */}
      <footer className="bg-[#051426] text-gray-400 py-12 border-t border-gray-900" id="global-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-900">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-950 rounded-none flex items-center justify-center border border-[#C9A227]/40 text-[#C9A227]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block font-display font-bold text-white text-sm tracking-widest uppercase">DIVINE ELEVATED</span>
                <span className="block font-mono text-[8px] text-gray-500 -mt-1 tracking-wider uppercase">Solution • Columbia MD</span>
              </div>
            </div>

            {/* Quick utility page jumpers */}
            <div className="flex flex-wrap justify-center gap-4 text-xs font-medium uppercase tracking-widest">
              <button onClick={() => changeTab("home")} className="hover:text-white transition">Home</button>
              <button onClick={() => changeTab("services")} className="hover:text-white transition">Services</button>
              <button onClick={() => changeTab("management")} className="hover:text-white transition">Property Management</button>
              <button onClick={() => changeTab("portfolio")} className="hover:text-white transition">Portfolio</button>
              <button onClick={() => changeTab("about")} className="hover:text-white transition">About Us</button>
              <button onClick={() => changeTab("contact")} className="hover:text-white transition">Contact</button>
            </div>
          </div>

          <div className="text-center space-y-4 text-xs">
            {/* Columbia Specific SEO Footnotes */}
            <p className="max-w-2xl mx-auto text-[10px] text-gray-500 leading-relaxed font-mono">
              Maryland licensed general contractor hubs. Providing construction company columbia md services, property management columbia md, interior home renovations, tenant placement and property maintenance services Maryland.
            </p>

            {/* COPYRIGHTS / REQUIREMENT 8 FOOTER MANDATES */}
            <p className="text-[11px] text-gray-400 font-medium tracking-wide">
              © {new Date().getFullYear()} Divine Elevated Solution. All rights reserved.
            </p>
            <p className="text-[11px] text-gray-500 font-sans tracking-wide">
              Developed by <a href="https://iwebnext.com" target="_blank" rel="noopener noreferrer" className="text-[#C9A227] hover:underline font-bold">iWebNext</a>
            </p>
          </div>

        </div>
      </footer>

      {/* SECURE FLOATING COMPASS CHATBOT ROOT */}
      <AIChatbot />

      {/* ESTIMATE LEAD MODAL DIALOG */}
      <EstimateModal 
        isOpen={isEstimateOpen} 
        onClose={() => setIsEstimateOpen(false)} 
      />

      {/* SCROLL TO TOP FLOATING ACTION BUTTON */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 z-40 bg-[#C9A227] hover:bg-black text-slate-950 hover:text-white p-3.5 rounded-none shadow-2xl transition duration-300 hover:scale-105 border border-[#C9A227] cursor-pointer"
          title="Scroll back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
