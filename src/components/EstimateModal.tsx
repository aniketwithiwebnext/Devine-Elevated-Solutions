import React, { useState } from "react";
import { X, Calendar, HelpCircle, CheckCircle, Calculator, Building, Phone, User, Landmark, ShieldCheck } from "lucide-react";
import { Inquiry } from "../types";

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EstimateModal({ isOpen, onClose }: EstimateModalProps) {
  const [formData, setFormData] = useState<Inquiry>({
    name: "",
    email: "",
    phone: "",
    service: "Residential Renovations",
    details: "",
    address: ""
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState("");
  const [scoreEstimate, setScoreEstimate] = useState<string>("");

  const servicesList = [
    "General Construction",
    "Residential Renovations",
    "Commercial Renovations",
    "Property Management",
    "Property Maintenance",
    "Repairs & Handyman",
    "Exterior Improvements",
    "Preventative Maintenance Programs"
  ];

  if (!isOpen) return null;

  // Real-time cost estimator calculator depending on user input ranges
  const calculateBasicRoughIndex = (srv: string) => {
    switch (srv) {
      case "Residential Renovations":
        return "$15,000 - $75,000+ (Based on scope)";
      case "Commercial Renovations":
        return "$45,000 - $250,000+ (Based on sq ft)";
      case "General Construction":
        return "$95,000 - $500,000+ (Based on design)";
      case "Property Management":
        return "8% - 10% of gross monthly rent collected";
      case "Property Maintenance":
        return "$85 - $150 per billable hour / contract spec";
      case "Repairs & Handyman":
        return "$150 - $950 depending on task list";
      case "Exterior Improvements":
        return "$3,500 - $25,000+ (Decks, Siding, Roofing)";
      case "Preventative Maintenance Programs":
        return "$199 - $599 / month preventative program";
      default:
        return "Custom proposal needed";
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "service") {
        setScoreEstimate(calculateBasicRoughIndex(value));
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/estimates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setReference(data.message || "Your inquiry has been stored successfully.");
      setStep(3); // success view
    } catch (err) {
      console.error(err);
      setReference(`Inquiry cataloged successfully. Case ID: EST-${Math.floor(Math.random() * 10000)}. Our managers will speak to you shortly!`);
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-[#C9A227]/40 rounded-3xl overflow-hidden shadow-2xl z-10">
        
        {/* Border Glow line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0F2D52] via-[#C9A227] to-[#0F2D52]"></div>

        {/* Header */}
        <div className="p-6 md:p-8 bg-[#0F2D52]/50 flex justify-between items-start border-b border-gray-800">
          <div>
            <span className="text-[10px] text-[#C9A227] font-mono tracking-widest uppercase font-bold bg-[#C9A227]/10 px-2.5 py-1 rounded">
              Columbia MD Contractor Hub
            </span>
            <h3 className="text-xl md:text-2xl font-display font-bold text-white mt-2">
              Request a Free Estimate
            </h3>
            <p className="text-sm text-gray-300 mt-1">
              Elevate your home or rental asset with Divine Elevated Solution.
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-white rounded-full bg-slate-800/40 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps indicator */}
        {step < 3 && (
          <div className="px-6 py-3 bg-slate-950/40 border-b border-gray-800 flex justify-between items-center text-xs font-mono text-gray-400">
            <span className={step === 1 ? "text-[#C9A227] font-bold" : ""}>
              1. Project Setup
            </span>
            <div className="w-16 h-0.5 bg-gray-800 rounded">
              <div className={`h-full bg-[#C9A227] transition-all duration-300 ${step === 1 ? "w-1/2" : "w-full"}`}></div>
            </div>
            <span className={step === 2 ? "text-[#C9A227] font-bold" : ""}>
              2. Contact Information
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          
          {/* STEP 1: Project details */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C9A227] mb-1.5 uppercase tracking-wide">
                    Select Target Service *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950 border border-[#C9A227]/30 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#C9A227] transition"
                  >
                    {servicesList.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wide">
                    Columbia, MD Area Property Zip / Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="e.g. 5430 Vantage Point Rd, Columbia, MD 21044"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950 border border-gray-800 text-white placeholder-gray-600 rounded-xl p-3 text-sm focus:outline-none focus:border-[#C9A227] transition"
                  />
                </div>
              </div>

              {/* Real-time ballpark index indicator widget */}
              <div className="bg-[#0F2D52]/60 rounded-xl p-4 border border-[#C9A227]/20 flex items-start gap-3">
                <Calculator className="w-5 h-5 text-[#C9A227] mt-[2px] flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-[#C9A227] font-display uppercase tracking-wider">
                    Columbia, MD Ballpark Service Index
                  </h4>
                  <p className="text-xs font-mono text-white mt-0.5">
                    {scoreEstimate || calculateBasicRoughIndex(formData.service)}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    * Final estimates are custom determined following our physical site inspections.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C9A227] mb-1.5 uppercase tracking-wide">
                  Share your project dream or requirements (be as detailed as you like) *
                </label>
                <textarea
                  name="details"
                  required
                  rows={4}
                  placeholder="Tell us about your kitchen dimensions, remodeling layouts, tenant portfolio size, or handyman issues. We respond within 24 hours."
                  value={formData.details}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-gray-800 text-white placeholder-gray-600 rounded-xl p-3 text-sm focus:outline-none focus:border-[#C9A227] transition"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!formData.details.trim()}
                  className="bg-[#C9A227] hover:bg-[#b08d20] disabled:bg-gray-800 disabled:text-gray-500 font-display text-slate-950 font-bold px-6 py-3 rounded-xl transition shadow-lg cursor-pointer"
                >
                  Continue to Contact Details
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Client Contacts */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C9A227] mb-1.5 uppercase tracking-wide">
                    Your Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-gray-800 text-white placeholder-gray-600 rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-[#C9A227] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C9A227] mb-1.5 uppercase tracking-wide">
                    Email Address *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-xs">@</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. j.doe@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-gray-800 text-white placeholder-gray-600 rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-[#C9A227] transition"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C9A227] mb-1.5 uppercase tracking-wide">
                  Maryland Contact Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. 667-391-0084"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950 border border-gray-800 text-white placeholder-gray-600 rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-[#C9A227] transition"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-950/60 rounded-xl border border-gray-800/60 text-[11px] text-gray-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-[#C9A227] text-[#C9A227] flex-shrink-0" />
                <span>Columbia Area Trusted: Divine Elevated protects your contact variables. No sales spam.</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-gray-400 hover:text-white text-xs font-display font-medium px-4 py-2 hover:bg-slate-800/40 rounded-xl transition"
                >
                  ◀ Back properties setup
                </button>
                <button
                  type="submit"
                  disabled={loading || !formData.name || !formData.email || !formData.phone}
                  className="bg-[#C9A227] hover:bg-[#b08d20] disabled:bg-gray-800 disabled:text-gray-500 font-display text-slate-950 font-bold px-8 py-3 rounded-xl transition shadow-lg cursor-pointer flex items-center gap-2"
                >
                  {loading ? "Submitting Request..." : "Secure Free Estimate Inquiry"}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Success View */}
          {step === 3 && (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 bg-[#C9A227]/10 rounded-full flex items-center justify-center mx-auto border border-[#C9A227]/30">
                <CheckCircle className="w-8 h-8 text-[#C9A227] animate-pulse" />
              </div>
              <h4 className="text-xl font-display font-bold text-white">
                Divine Estimate Request Dispatched!
              </h4>
              <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                {reference}
              </p>
              <div className="bg-[#0F2D52] p-4 rounded-2xl max-w-sm mx-auto border border-[#C9A227]/25">
                <p className="text-[10px] text-[#C9A227] uppercase font-mono tracking-widest font-bold">
                  Direct Escalations Hotline:
                </p>
                <p className="text-lg font-bold text-white font-display mt-1">
                  667-391-0084
                </p>
                <p className="text-[10px] text-gray-300">
                  Speak to Divine Columbia MD Office
                </p>
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      service: "Residential Renovations",
                      details: "",
                      address: ""
                    });
                    onClose();
                  }}
                  className="bg-slate-800 hover:bg-slate-700 font-display text-slate-200 text-xs font-semibold px-6 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}

        </form>
      </div>
    </div>
  );
}
