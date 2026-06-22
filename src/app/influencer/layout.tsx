"use client";

import React from "react";
import InfluencerLayout from "../components/InfluencerLayout";
import { OutletProvider } from "../utils/react-router-shim";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <OutletProvider nestedChildren={children}>
      <InfluencerLayout />
    </OutletProvider>
  );
}
