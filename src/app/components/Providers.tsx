"use client";

import React from "react";
import { AuthProvider } from "../context/AuthContext";
import { StatisticsProvider } from "../context/StatisticsContext";
import { CollaborationProvider } from "../context/CollaborationContext";
import { AdminUsersProvider } from "../context/AdminUsersContext";
import { SiteSettingsProvider } from "../context/SiteSettingsContext";
import { FooterProvider } from "../context/FooterContext";
import { Toaster } from "sonner";
import { DevTools } from "./DevTools";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <StatisticsProvider>
        <CollaborationProvider>
          <AdminUsersProvider>
            <SiteSettingsProvider>
              <FooterProvider>
                <div className="w-full max-w-[100vw] overflow-x-hidden">
                  {children}
                </div>
                <Toaster
                  position="top-right"
                  closeButton
                  toastOptions={{
                    style: {
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontFamily: "'Inter', sans-serif",
                    },
                  }}
                />
                <DevTools />
              </FooterProvider>
            </SiteSettingsProvider>
          </AdminUsersProvider>
        </CollaborationProvider>
      </StatisticsProvider>
    </AuthProvider>
  );
}
