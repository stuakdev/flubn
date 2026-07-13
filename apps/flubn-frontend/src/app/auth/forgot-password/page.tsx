"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, KeyRound, ArrowRight } from "lucide-react";
import { AuthLeftPanel, fadeUp, stagger } from "../shared";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/auth/verify-otp");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex font-['Inter',sans-serif]">
      <AuthLeftPanel />
      
      <div className="flex-1 bg-[#f8f9fc] flex items-center justify-center p-6 sm:p-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="w-full max-w-[420px]"
        >
          <motion.div variants={fadeUp} className="text-center mb-8 lg:hidden">
            <Link href="/">
              <div className="h-10 w-10 bg-[#0a090f] rounded-xl flex items-center justify-center shadow-lg mx-auto mb-4">
                <span className="text-white font-bold text-xl tracking-tighter">F.</span>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#2F6BFF] text-sm font-medium">Account Recovery</span>
            </div>
            <h1 className="text-[28px] text-[#0a090f] font-bold tracking-[-1px]">Reset Password</h1>
            <p className="text-[#64748b] mt-1.5 text-[15px]">
              Enter your email to receive a secure 6-digit verification code.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8">
            <div className="bg-white rounded-[20px] shadow-[0_2px_20px_rgba(0,0,0,0.06)] border border-[#e2e8f0]/60 p-7">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-[13px] text-[#64748b] mb-1.5 block">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    required
                    className="w-full px-4 py-3 bg-white border border-[#e2e8f0] rounded-[12px] text-[#1a1a2e] text-[15px] placeholder:text-[#b0b8c9] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 text-white rounded-[12px] hover:opacity-90 transition-all flex items-center justify-center gap-2 text-[15px] font-medium shadow-lg shadow-[#2F6BFF]/20"
                  style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 60%, #6BA9FF 100%)" }}
                >
                  {isLoading ? "Sending..." : "Send Verification Code"}
                  <ArrowRight size={16} />
                </button>
              </form>

              <div className="mt-6 text-center">
                <Link href="/auth/login" className="inline-flex items-center text-[14px] text-[#94a3b8] hover:text-[#2F6BFF] transition-colors font-medium">
                  <ArrowLeft size={16} className="mr-1.5" />
                  Back to Log in
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
