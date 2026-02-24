"use client";

import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/services/queryClient";
import { AuthContextProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/components/shared/Toast";

type ProvidersProps = {
  children: ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <ToastProvider>{children}</ToastProvider>
      </AuthContextProvider>
    </QueryClientProvider>
  );
}
