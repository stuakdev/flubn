"use client";

import React from "react";
import { useParams } from "next/navigation";

// Import all Admin page components
import AdminDashboard from "@/components/pages/admin/AdminDashboard";
import AdminUsers from "@/components/pages/admin/AdminUsers";
import AdminInfluencers from "@/components/pages/admin/AdminInfluencers";
import AdminBrands from "@/components/pages/admin/AdminBrands";
import AdminSubscriptions from "@/components/pages/admin/AdminSubscriptions";
import AdminCollaborations from "@/components/pages/admin/AdminCollaborations";
import AdminRatings from "@/components/pages/admin/AdminRatings";
import AdminBlogs from "@/components/pages/admin/AdminBlogs";
import AdminPayments from "@/components/pages/admin/AdminPayments";
import AdminPricing from "@/components/pages/admin/AdminPricing";
import AdminTestimonials from "@/components/pages/admin/AdminTestimonials";
import AdminTrustBadges from "@/components/pages/admin/TrustBadges";
import AdminDeletionRequests from "@/components/pages/admin/AdminDeletionRequests";
import AdminPaymentGateway from "@/components/pages/admin/AdminPaymentGateway";
import AdminFooterSettings from "@/components/pages/admin/AdminFooterSettings";
import AdminIPTracking from "@/components/pages/admin/AdminIPTracking";
import AdminSalesInquiries from "@/components/pages/admin/AdminSalesInquiries";
import AdminSettings from "@/components/pages/admin/AdminSettings";
import AdminEmailCenter from "@/components/pages/admin/AdminEmailCenter";
import AdminChatMonitor from "@/components/pages/admin/AdminChatMonitor";
import AdminBrandVerification from "@/components/pages/admin/AdminBrandVerification";
import AdminCoupons from "@/components/pages/admin/AdminCoupons";
import AdminTrustLogos from "@/components/pages/admin/AdminTrustLogos";
import NotFound from "@/components/pages/NotFound";

export default function AdminCatchAllPage() {
  const params = useParams();
  const slugArray = params?.slug as string[] | undefined;
  const subRoute = slugArray && slugArray.length > 0 ? slugArray[0] : "";

  switch (subRoute) {
    case "":
      return <AdminDashboard />;
    case "users":
      return <AdminUsers />;
    case "influencers":
      return <AdminInfluencers />;
    case "brands":
      return <AdminBrands />;
    case "subscriptions":
      return <AdminSubscriptions />;
    case "collaborations":
      return <AdminCollaborations />;
    case "ratings":
      return <AdminRatings />;
    case "blogs":
      return <AdminBlogs />;
    case "payments":
      return <AdminPayments />;
    case "pricing":
      return <AdminPricing />;
    case "testimonials":
      return <AdminTestimonials />;
    case "trust-badges":
      return <AdminTrustBadges />;
    case "deletion-requests":
      return <AdminDeletionRequests />;
    case "payment-gateway":
      return <AdminPaymentGateway />;
    case "footer-settings":
      return <AdminFooterSettings />;
    case "ip-tracking":
      return <AdminIPTracking />;
    case "sales-inquiries":
      return <AdminSalesInquiries />;
    case "settings":
      return <AdminSettings />;
    case "email-center":
      return <AdminEmailCenter />;
    case "chat-monitor":
      return <AdminChatMonitor />;
    case "brand-verification":
      return <AdminBrandVerification />;
    case "coupons":
      return <AdminCoupons />;
    case "trust-logos":
      return <AdminTrustLogos />;
    default:
      return <NotFound />;
  }
}
