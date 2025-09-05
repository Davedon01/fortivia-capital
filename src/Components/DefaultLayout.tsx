import React from "react";
import Header from "./Header";
import NavBar from "./NavBar";
import Footer from "./Footer";

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />
      <NavBar />
      {children}
      <Footer />
    </>
  );
};

export default DefaultLayout;
