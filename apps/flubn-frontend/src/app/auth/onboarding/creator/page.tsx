"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Sparkles, Instagram, Youtube, CheckCircle2, ChevronRight, BarChart3, ArrowRight } from "lucide-react";
import { fadeUp, stagger } from "../../shared";

export default function CreatorOnboardingPage() {
  const router = useRouter();
  const [connectedInsta, setConnectedInsta] = useState(false);
  const [connectedYt, setConnectedYt] = useState(false);
  const [isLoadingInsta, setIsLoadingInsta] = useState(false);

  const handleConnectInsta = () => {
    setIsLoadingInsta(true);
    setTimeout(() => {
      setIsLoadingInsta(false);
      setConnectedInsta(true);
    }, 1500);
  };

  const handleFinish = () => router.push("/dashboard");

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl w-full mx-auto">
        
        <motion.div variants={fadeUp} className="text-center mb-10">
          <div className="flex justify-center mb-5">
            <div className="h-16 w-16 rounded-[20px] flex items-center justify-center shadow-lg shadow-[#2F6BFF]/20" style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 100%)" }}>
              <Sparkles size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-[32px] font-bold tracking-tight text-[#0a090f]">
            Sync your audience metrics
          </h1>
          <p className="mt-3 text-[15px] text-[#64748b] max-w-lg mx-auto">
            Connect your social media accounts to live-fetch verified follower metrics and validation parameters.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="bg-white rounded-[24px] shadow-[0_2px_24px_rgba(0,0,0,0.06)] border border-[#e2e8f0]/60 overflow-hidden">
          <div className="p-8 space-y-6">
            
            <div className="grid gap-4">
              {/* Instagram Connection */}
              <div className={`relative flex items-center justify-between p-5 rounded-[16px] border-2 transition-all ${connectedInsta ? "border-[#10b981] bg-[#f0fdf4]" : "border-[#e2e8f0] hover:border-[#2F6BFF]/40 bg-white shadow-sm"}`}>
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-[12px] flex items-center justify-center shadow-sm ${connectedInsta ? "bg-[#10b981] text-white" : "bg-[#f8f9fc] border border-[#e2e8f0]"}`}>
                    {connectedInsta ? <CheckCircle2 size={24} /> : <Instagram size={24} className="text-[#E1306C]" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a090f] text-[15px]">Instagram Insights API</h3>
                    <p className="text-[13px] text-[#64748b] mt-0.5">
                      {connectedInsta ? "@creator_verified • 124K Followers" : "Required for Creator matching"}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={handleConnectInsta}
                  disabled={connectedInsta || isLoadingInsta}
                  className={`px-5 py-2.5 rounded-[10px] font-medium text-[13px] transition-all shadow-sm ${
                    connectedInsta 
                      ? "bg-transparent text-[#10b981] cursor-default shadow-none" 
                      : "bg-white border border-[#e2e8f0] text-[#1a1a2e] hover:bg-[#f8f9fc] active:scale-95"
                  }`}
                >
                  {isLoadingInsta ? "Connecting..." : connectedInsta ? "Connected" : "Connect"}
                </button>
              </div>

              {/* YouTube Connection */}
              <div className={`relative flex items-center justify-between p-5 rounded-[16px] border-2 transition-all ${connectedYt ? "border-[#10b981] bg-[#f0fdf4]" : "border-[#e2e8f0] hover:border-[#2F6BFF]/40 bg-white shadow-sm"}`}>
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-[12px] flex items-center justify-center shadow-sm ${connectedYt ? "bg-[#10b981] text-white" : "bg-[#f8f9fc] border border-[#e2e8f0]"}`}>
                    {connectedYt ? <CheckCircle2 size={24} /> : <Youtube size={24} className="text-[#FF0000]" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a090f] text-[15px]">YouTube Creator Studio</h3>
                    <p className="text-[13px] text-[#64748b] mt-0.5">
                      {connectedYt ? "CreatorVlogs • 89K Subs" : "Sync video analytics"}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setConnectedYt(true)}
                  disabled={connectedYt}
                  className={`px-5 py-2.5 rounded-[10px] font-medium text-[13px] transition-all shadow-sm ${
                    connectedYt 
                      ? "bg-transparent text-[#10b981] cursor-default shadow-none" 
                      : "bg-white border border-[#e2e8f0] text-[#1a1a2e] hover:bg-[#f8f9fc] active:scale-95"
                  }`}
                >
                  {connectedYt ? "Connected" : "Connect"}
                </button>
              </div>
            </div>

            <div className="bg-[#f8faff] border border-[#2F6BFF]/20 rounded-[16px] p-5 flex items-start gap-4">
              <BarChart3 size={24} className="text-[#2F6BFF] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-[#0a090f] text-[14px]">Why connect your accounts?</h4>
                <p className="text-[13px] text-[#64748b] mt-1.5 leading-relaxed">
                  Brands filter creators based on live metrics. Connecting ensures you appear in verified search results and qualifies you for premium campaign rates.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-[#f8f9fc] p-6 border-t border-[#e2e8f0]/60 space-y-5">
             <button
                onClick={handleFinish}
                className="w-full group flex items-center justify-center py-3.5 px-4 rounded-[12px] shadow-lg shadow-[#2F6BFF]/20 text-[15px] font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 60%, #6BA9FF 100%)" }}
              >
                Go to Dashboard
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center">
                <button className="text-[13px] font-medium text-[#94a3b8] hover:text-[#2F6BFF] transition-colors inline-flex items-center">
                  Skip for now, complete via bio-tag verification
                </button>
              </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
