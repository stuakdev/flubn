"use client";

import React from "react";
import { useParams } from "next/navigation";

// Import all Admin page components
import AdminDashboard from "../../pages/admin/AdminDashboard";
import AdminUsers from "../../pages/admin/AdminUsers";
import AdminInfluencers from "../../pages/admin/AdminInfluencers";
import AdminBrands from "../../pages/admin/AdminBrands";
import AdminSubscriptions from "../../pages/admin/AdminSubscriptions";
import AdminCollaborations from "../../pages/admin/AdminCollaborations";
import AdminRatings from "../../pages/admin/AdminRatings";
import AdminBlogs from "../../pages/admin/AdminBlogs";
import AdminPayments from "../../pages/admin/AdminPayments";
import AdminPricing from "../../pages/admin/AdminPricing";
import AdminTestimonials from "../../pages/admin/AdminTestimonials";
import AdminTrustBadges from "../../pages/admin/TrustBadges";
import AdminDeletionRequests from "../../pages/admin/AdminDeletionRequests";
import AdminPaymentGateway from "../../pages/admin/AdminPaymentGateway";
import AdminFooterSettings from "../../pages/admin/AdminFooterSettings";
import AdminIPTracking from "../../pages/admin/AdminIPTracking";
import AdminSalesInquiries from "../../pages/admin/AdminSalesInquiries";
import AdminSettings from "../../pages/admin/AdminSettings";
import AdminEmailCenter from "../../pages/admin/AdminEmailCenter";
import AdminChatMonitor from "../../pages/admin/AdminChatMonitor";
import AdminBrandVerification from "../../pages/admin/AdminBrandVerification";
import AdminCoupons from "../../pages/admin/AdminCoupons";
import AdminTrustLogos from "../../pages/admin/AdminTrustLogos";
import NotFound from "../../pages/NotFound";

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
