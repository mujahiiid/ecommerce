import type { ReactNode } from "react";
import type { Metadata } from "next";
import Providers from "./providers";
import RootLayout from "@/components/shared/RootLayout";
import "@/index.css";

export const metadata: Metadata = {
  title: "FORME",
  description: "FORME — a considered edit of clothing, bags and accessories. A portfolio storefront demo.",
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <RootLayout>{children}</RootLayout>
        </Providers>
      </body>
    </html>
  );
}
