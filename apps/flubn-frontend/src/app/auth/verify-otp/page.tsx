"use client";
import React, { useState, useRef, KeyboardEvent, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, RefreshCw, ArrowRight } from "lucide-react";
import { AuthLeftPanel, fadeUp, stagger } from "../shared";

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs[index + 1].current?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").slice(0, 6);
    if (!/^[0-9]+$/.test(pastedData)) return;
    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) newOtp[i] = pastedData[i];
    setOtp(newOtp);
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs[nextIndex].current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/auth/onboarding");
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
              <span className="text-[#2F6BFF] text-sm font-medium">Verify your email</span>
            </div>
            <h1 className="text-[28px] text-[#0a090f] font-bold tracking-[-1px]">Enter Security Code</h1>
            <p className="text-[#64748b] mt-1.5 text-[15px]">
              We sent a 6-digit verification code to your email.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8">
            <div className="bg-white rounded-[20px] shadow-[0_2px_20px_rgba(0,0,0,0.06)] border border-[#e2e8f0]/60 p-7">
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="flex justify-between gap-2 max-w-xs mx-auto">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={inputRefs[index]}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className="w-12 h-14 text-center text-xl font-semibold border-[#e2e8f0] rounded-[12px] border focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] transition-all outline-none bg-[#f8f9fc] focus:bg-white text-[#1a1a2e]"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={otp.some(d => !d) || isLoading}
                  className="w-full py-3.5 text-white rounded-[12px] hover:opacity-90 transition-all flex items-center justify-center gap-2 text-[15px] font-medium shadow-lg shadow-[#2F6BFF]/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 60%, #6BA9FF 100%)" }}
                >
                  {isLoading ? "Verifying..." : "Verify & Continue"}
                  <ArrowRight size={16} />
                </button>
              </form>

              <div className="mt-6 flex flex-col items-center justify-center space-y-4">
                <button
                  disabled={timeLeft > 0}
                  onClick={() => setTimeLeft(60)}
                  className="inline-flex items-center text-[13px] font-medium text-[#64748b] hover:text-[#2F6BFF] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RefreshCw size={14} className={`mr-1.5 ${timeLeft === 0 ? "text-[#2F6BFF]" : "text-[#94a3b8]"}`} />
                  {timeLeft > 0 ? `Resend Code in ${timeLeft}s` : "Resend Code"}
                </button>
                
                <Link href="/auth/login" className="inline-flex items-center text-[13px] text-[#94a3b8] hover:text-[#2F6BFF] transition-colors font-medium">
                  <ArrowLeft size={14} className="mr-1.5" />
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
