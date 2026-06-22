"use client";

import React from "react";
import AdminLayout from "../components/AdminLayout";
import { OutletProvider } from "../utils/react-router-shim";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <OutletProvider nestedChildren={children}>
      <AdminLayout />
    </OutletProvider>
  );
}
