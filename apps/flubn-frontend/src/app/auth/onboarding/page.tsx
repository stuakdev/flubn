"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Building2, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { fadeUp, stagger } from "../shared";

export default function OnboardingSelectionPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<"brand" | "creator" | null>(null);

  const handleContinue = () => {
    if (selectedRole) router.push(`/auth/onboarding/${selectedRole}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <div className="max-w-4xl w-full mx-auto">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center mb-12">
          <motion.h1 variants={fadeUp} className="text-[36px] sm:text-[44px] font-bold tracking-[-1px] text-[#0a090f]">
            How do you want to use Flubn?
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-3 text-[16px] text-[#64748b] max-w-2xl mx-auto leading-relaxed">
            Select your role to customize your workspace experience. You can always create another account type later.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={stagger} className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Brand Card */}
          <motion.div
            variants={fadeUp}
            onClick={() => setSelectedRole("brand")}
            className={`relative rounded-[24px] border-2 p-8 cursor-pointer transition-all duration-300 flex flex-col h-full bg-white group hover:-translate-y-1 ${
              selectedRole === "brand"
                ? "border-[#2F6BFF] shadow-[0_10px_40px_rgba(47,107,255,0.15)] ring-1 ring-[#2F6BFF]"
                : "border-[#e2e8f0]/60 hover:border-[#2F6BFF]/40 shadow-sm"
            }`}
          >
            {selectedRole === "brand" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-5 right-5 text-[#2F6BFF]">
                <CheckCircle2 size={28} className="fill-[#2F6BFF] text-white" />
              </motion.div>
            )}
            <div className={`h-16 w-16 rounded-[16px] flex items-center justify-center mb-6 transition-colors ${selectedRole === "brand" ? "bg-[#2F6BFF] text-white shadow-lg shadow-[#2F6BFF]/30" : "bg-[#f1f5f9] text-[#64748b] group-hover:bg-[#f8faff] group-hover:text-[#2F6BFF]"}`}>
              <Building2 size={32} />
            </div>
            <h3 className="text-[24px] font-bold text-[#0a090f] mb-3 tracking-tight">Brand Hub</h3>
            <p className="text-[#64748b] text-[15px] mb-8 flex-grow leading-relaxed">
              I want to hire verified creators, launch scaled influencer campaigns, and track marketing ROI dynamically.
            </p>
            <ul className="space-y-4 mb-4">
              {["Hire verified Creators", "Scaled Campaigns management", "Advanced analytics & ROI tracking"].map((feature, i) => (
                <li key={i} className="flex items-center text-[14px] text-[#1a1a2e] font-medium">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#2F6BFF] mr-3" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Creator Card */}
          <motion.div
            variants={fadeUp}
            onClick={() => setSelectedRole("creator")}
            className={`relative rounded-[24px] border-2 p-8 cursor-pointer transition-all duration-300 flex flex-col h-full bg-white group hover:-translate-y-1 ${
              selectedRole === "creator"
                ? "border-[#2F6BFF] shadow-[0_10px_40px_rgba(47,107,255,0.15)] ring-1 ring-[#2F6BFF]"
                : "border-[#e2e8f0]/60 hover:border-[#2F6BFF]/40 shadow-sm"
            }`}
          >
            {selectedRole === "creator" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-5 right-5 text-[#2F6BFF]">
                <CheckCircle2 size={28} className="fill-[#2F6BFF] text-white" />
              </motion.div>
            )}
            <div className={`h-16 w-16 rounded-[16px] flex items-center justify-center mb-6 transition-colors ${selectedRole === "creator" ? "bg-[#2F6BFF] text-white shadow-lg shadow-[#2F6BFF]/30" : "bg-[#f1f5f9] text-[#64748b] group-hover:bg-[#f8faff] group-hover:text-[#2F6BFF]"}`}>
              <Sparkles size={32} />
            </div>
            <h3 className="text-[24px] font-bold text-[#0a090f] mb-3 tracking-tight">Creator Studio</h3>
            <p className="text-[#64748b] text-[15px] mb-8 flex-grow leading-relaxed">
              I want to monetize my content, connect with top brands, and track my audience growth with live insights.
            </p>
            <ul className="space-y-4 mb-4">
              {["Monetize your content", "Sync social profiles easily", "Track growth metrics in real-time"].map((feature, i) => (
                <li key={i} className="flex items-center text-[14px] text-[#1a1a2e] font-medium">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#2F6BFF] mr-3" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mt-12 flex justify-center">
          <button
            onClick={handleContinue}
            disabled={!selectedRole}
            className="group flex items-center justify-center py-4 px-10 rounded-[14px] shadow-lg text-[16px] font-medium text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed min-w-[300px]"
            style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 60%, #6BA9FF 100%)" }}
          >
            {selectedRole ? `Continue as ${selectedRole === "brand" ? "Brand" : "Creator"}` : "Select a role to continue"}
            {selectedRole && <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
