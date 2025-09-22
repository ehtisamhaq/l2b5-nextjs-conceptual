import React from "react";
import Header from "./components/header";
import Footer from "./components/footer";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <Header />
      {/* RootLayout */}
      {children}
      <Footer />
    </main>
  );
};

export default RootLayout;
