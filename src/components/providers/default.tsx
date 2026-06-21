import { Toaster } from "sonner";
import { ReactNode } from "react";

export function DefaultProviders({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster position="top-center" />
    </>
  );
}
