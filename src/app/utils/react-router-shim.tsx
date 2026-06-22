"use client";

import React, { createContext, useContext } from "react";
import NextLink from "next/link";
import { useRouter, usePathname, useParams as useNextParams, useSearchParams as useNextSearchParams } from "next/navigation";

// Shim Link component mapping "to" to "href"
export const Link = React.forwardRef<HTMLAnchorElement, any>(({ to, href, ...props }, ref) => {
  const target = to || href || "#";
  return <NextLink href={target} ref={ref} {...props} />;
});
Link.displayName = "Link";

// Shim useNavigate
export function useNavigate() {
  const router = useRouter();
  return (to: any, options?: any) => {
    if (typeof to === "number") {
      if (to === -1) {
        router.back();
      } else if (to === 1) {
        router.forward();
      }
    } else {
      if (options?.replace) {
        router.replace(to);
      } else {
        router.push(to);
      }
    }
  };
}

// Shim useParams
export function useParams() {
  const params = useNextParams();
  return params || {};
}

// Shim useSearchParams
export function useSearchParams() {
  const searchParams = useNextSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const setParams = (newParams: any) => {
    const nextParams = new URLSearchParams(searchParams?.toString() || "");
    if (typeof newParams === "function") {
      // Not strictly needed unless advanced usage exists, but simple fallback:
      const resolved = newParams(searchParams);
      Object.entries(resolved).forEach(([key, val]) => {
        if (val === null || val === undefined) {
          nextParams.delete(key);
        } else {
          nextParams.set(key, String(val));
        }
      });
    } else {
      Object.entries(newParams).forEach(([key, val]) => {
        if (val === null || val === undefined) {
          nextParams.delete(key);
        } else {
          nextParams.set(key, String(val));
        }
      });
    }
    router.push(`${pathname}?${nextParams.toString()}`);
  };

  return [searchParams || new URLSearchParams(), setParams] as const;
}

// Shim useLocation
export function useLocation() {
  const pathname = usePathname();
  const searchParams = useNextSearchParams();
  return {
    pathname: pathname || "",
    search: searchParams ? `?${searchParams.toString()}` : "",
    hash: "",
    state: null,
    key: "default"
  };
}

// Shim useNavigationType
export function useNavigationType() {
  return "PUSH";
}

// Shim Outlet and OutletContext
const OutletContext = createContext<any>(null);

export function Outlet() {
  const contextValue = useContext(OutletContext);
  return contextValue?.children || null;
}

export function useOutletContext() {
  const contextValue = useContext(OutletContext);
  return contextValue?.context;
}

export function OutletProvider({ children, nestedChildren, context }: { children: React.ReactNode; nestedChildren: React.ReactNode; context?: any }) {
  return (
    <OutletContext.Provider value={{ children: nestedChildren, context }}>
      {children}
    </OutletContext.Provider>
  );
}
