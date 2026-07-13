"use client";

import Link from "next/link";

export const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export const MetaIcon = ({ color = "white" }: { color?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill={color}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export const AuthLeftPanel = () => (
  <div className="hidden lg:flex lg:w-[48%] relative bg-[#0a090f] overflow-hidden items-center justify-center">
    <div className="absolute inset-0">
      <div className="absolute top-0 right-0 w-[70%] h-full opacity-40" style={{ background: "radial-gradient(ellipse at 70% 30%, rgba(47,107,255,0.5), transparent 60%)" }} />
      <div className="absolute bottom-0 left-[10%] w-[50%] h-[60%] opacity-25" style={{ background: "radial-gradient(ellipse at 30% 100%, rgba(107,169,255,0.4), transparent 70%)" }} />
      <div className="absolute top-[20%] left-[40%] w-[40%] h-[40%] opacity-15" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(15,61,145,0.6), transparent 60%)" }} />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
    </div>
    <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 500 600">
      <circle cx="350" cy="180" r="140" stroke="rgba(47,107,255,0.25)" strokeWidth="25" fill="none" />
      <circle cx="150" cy="420" r="100" stroke="rgba(107,169,255,0.2)" strokeWidth="20" fill="none" />
      <circle cx="380" cy="450" r="60" stroke="rgba(255,255,255,0.05)" strokeWidth="15" fill="none" />
    </svg>
    <div className="relative z-10 px-12 xl:px-16 max-w-[520px]">
      <Link href="/">
        <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-lg mb-12">
          <span className="text-[#0a090f] font-bold text-xl tracking-tighter">F.</span>
        </div>
      </Link>
      <h1 className="text-white text-[38px] xl:text-[48px] font-bold !leading-[1.05] tracking-[-2px]">
        Welcome to{" "}
        <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #2F6BFF 0%, #6BA9FF 100%)" }}>
          Flubn
        </span>
      </h1>
      <p className="text-white/40 text-[16px] leading-[26px] mt-5 max-w-[380px]">
        Connect with top creators and brands. Manage your collaborations and grow your influence.
      </p>
      <div className="flex gap-8 mt-10">
        {[
          { value: "10k+", label: "Creators" },
          { value: "5k+", label: "Brands" },
          { value: "98%", label: "Satisfaction" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-white text-[22px] tracking-[-0.5px] font-medium">{stat.value}</p>
            <p className="text-white/30 text-[13px] mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
