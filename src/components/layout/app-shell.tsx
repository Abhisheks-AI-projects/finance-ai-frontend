"use client";

import { useEffect } from "react";
import Sidebar from "./sidebar";
import MobileHeader from "./mobile-header";
import { MobileNavProvider } from "./mobile-nav-context";
import { useAppDispatch } from "@/store/hooks";
import { fetchUserMetadata } from "@/store/slices/authSlice";
import { useAuthReady } from "@/components/auth-sync";
import UpgradeModal from "@/components/modals/UpgradeModal";
import { useViewportHeight } from "@/hooks/useViewportHeight";

interface AppShellProps {
  children: React.ReactNode;
  mobileTitle?: string;
  hideMobileHeader?: boolean;
}

export default function AppShell({
  children,
  mobileTitle,
  hideMobileHeader,
}: AppShellProps) {
  const dispatch = useAppDispatch();
  const authReady = useAuthReady();
  const containerRef = useViewportHeight();

  useEffect(() => {
    if (authReady) {
      dispatch(fetchUserMetadata());
    }
  }, [authReady, dispatch]);
  return (
    <MobileNavProvider>
      <div ref={containerRef} className="fixed top-0 left-0 right-0 flex bg-background overflow-hidden" style={{ height: "100dvh" }}>
        <Sidebar />
        <main className="flex-1 flex flex-col min-h-0">
          {!hideMobileHeader && <MobileHeader title={mobileTitle} />}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {children}
          </div>
        </main>
      </div>
      <UpgradeModal />
    </MobileNavProvider>
  );
}
