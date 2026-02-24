import type { ReactNode } from "react";
import Navbar from './Navbar'

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] bg-white p-3">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>{children}</main>
    </>
  );
}

