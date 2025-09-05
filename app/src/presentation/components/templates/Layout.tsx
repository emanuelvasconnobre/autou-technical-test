import React, { JSX, ReactNode } from "react";
import SEOHead from "../organisms/SEOHead";
import Navbar from "../organisms/NavBar";

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps): JSX.Element => {
  return (
    <div className="text-sm min-sm:text-base min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900">
      <SEOHead />
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default Layout;
