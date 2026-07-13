"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { GoogleIcon, MetaIcon, AuthLeftPanel, fadeUp, stagger } from "../shared";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "meta" | null>(null);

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
              <span className="text-[#2F6BFF] text-sm font-medium">Join us</span>
            </div>
            <h1 className="text-[28px] text-[#0a090f] font-bold tracking-[-1px]">Create an account</h1>
            <p className="text-[#64748b] mt-1.5 text-[15px]">Sign up to scale your campaigns</p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8">
            <div className="bg-white rounded-[20px] shadow-[0_2px_20px_rgba(0,0,0,0.06)] border border-[#e2e8f0]/60 p-7">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-[13px] text-[#64748b] mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 bg-white border border-[#e2e8f0] rounded-[12px] text-[#1a1a2e] text-[15px] placeholder:text-[#b0b8c9] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] transition-all"
                  />
                </div>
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
                <div>
                  <label className="text-[13px] text-[#64748b] mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      required
                      className="w-full px-4 py-3 bg-white border border-[#e2e8f0] rounded-[12px] text-[#1a1a2e] text-[15px] placeholder:text-[#b0b8c9] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] transition-all pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#64748b] transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 text-white rounded-[12px] hover:opacity-90 transition-all flex items-center justify-center gap-2 text-[15px] font-medium shadow-lg shadow-[#2F6BFF]/20 mt-2"
                  style={{ background: "linear-gradient(135deg, #0F3D91 0%, #2F6BFF 60%, #6BA9FF 100%)" }}
                >
                  {isLoading ? "Creating..." : "Create Account"}
                  <ArrowRight size={16} />
                </button>
              </form>

              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-[#e2e8f0]" />
                <span className="text-[12px] text-[#94a3b8]">or continue with</span>
                <div className="flex-1 h-px bg-[#e2e8f0]" />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setOauthLoading("google")}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border-2 border-[#e2e8f0] rounded-[12px] hover:border-[#4285F4]/40 hover:bg-[#f8faff] transition-all text-[13px] text-[#1a1a2e] shadow-sm"
                >
                  <GoogleIcon />
                  <span className="font-medium">Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOauthLoading("meta")}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-[12px] hover:opacity-90 transition-all text-[13px] text-white shadow-sm"
                  style={{ background: "#1877F2" }}
                >
                  <MetaIcon />
                  <span className="font-medium">Instagram</span>
                </button>
              </div>

              <p className="text-center text-[14px] text-[#94a3b8]">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-[#2F6BFF] hover:underline font-medium">
                  Log in
                </Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
