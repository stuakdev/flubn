"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Building2, Globe, MapPin, Instagram, Info, ArrowRight, ArrowLeft } from "lucide-react";
import { fadeUp, stagger } from "../../shared";

export default function BrandOnboardingPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl w-full mx-auto">
        
        <motion.div variants={fadeUp} className="text-center mb-10">
          <div className="flex justify-center mb-5">
            <div className="h-16 w-16 rounded-[20px] flex items-center justify-center shadow-lg shadow-[#2F6BFF]/20" style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 100%)" }}>
              <Building2 size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-[32px] font-bold tracking-tight text-[#0a090f]">
            Verify your Brand
          </h1>
          <p className="mt-3 text-[15px] text-[#64748b]">
            Help us verify your business identity to unlock full platform access and start hiring creators.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="bg-white rounded-[24px] shadow-[0_2px_24px_rgba(0,0,0,0.06)] border border-[#e2e8f0]/60 overflow-hidden">
          <div className="p-8">
            <div className="bg-[#f8faff] border border-[#2F6BFF]/20 rounded-[16px] p-5 flex items-start gap-3 mb-8">
              <Info size={20} className="text-[#2F6BFF] mt-0.5 flex-shrink-0" />
              <p className="text-[13px] text-[#1a1a2e] leading-relaxed">
                <span className="font-semibold block mb-1">Admin Verification Required</span>
                Your submission will be processed by our admin verification queue. Access to full profile metrics directories will be available immediately upon approval.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-[13px] font-medium text-[#64748b] mb-1.5">
                    Company Website
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Globe size={18} className="text-[#94a3b8]" />
                    </div>
                    <input
                      type="url"
                      required
                      className="block w-full pl-11 px-4 py-3 bg-[#f8f9fc] border border-[#e2e8f0] rounded-[12px] text-[#1a1a2e] text-[15px] placeholder:text-[#b0b8c9] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] focus:bg-white transition-all"
                      placeholder="https://yourcompany.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-[#64748b] mb-1.5">
                    Google My Business URL
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <MapPin size={18} className="text-[#94a3b8]" />
                    </div>
                    <input
                      type="url"
                      className="block w-full pl-11 px-4 py-3 bg-[#f8f9fc] border border-[#e2e8f0] rounded-[12px] text-[#1a1a2e] text-[15px] placeholder:text-[#b0b8c9] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] focus:bg-white transition-all"
                      placeholder="https://g.page/r/..."
                    />
                  </div>
                  <p className="mt-1.5 text-[12px] text-[#94a3b8]">Optional, but speeds up verification.</p>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-[#64748b] mb-1.5">
                    Instagram Business Handle
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Instagram size={18} className="text-[#94a3b8]" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-11 px-4 py-3 bg-[#f8f9fc] border border-[#e2e8f0] rounded-[12px] text-[#1a1a2e] text-[15px] placeholder:text-[#b0b8c9] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] focus:bg-white transition-all"
                      placeholder="@yourcompany"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full group flex items-center justify-center py-3.5 px-4 rounded-[12px] shadow-lg shadow-[#2F6BFF]/20 text-[15px] font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
                  style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 60%, #6BA9FF 100%)" }}
                >
                  Submit for Admin Review
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
          <div className="bg-[#f8f9fc] p-5 text-center border-t border-[#e2e8f0]/60">
             <Link href="/auth/onboarding" className="inline-flex items-center text-[13px] font-medium text-[#64748b] hover:text-[#2F6BFF] transition-colors">
               <ArrowLeft size={14} className="mr-1.5" />
               Changed your mind? Go back
             </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
