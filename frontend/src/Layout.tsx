import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Bottombar from "./components/Bottombar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[20%_80%] h-full">
          <Sidebar />
          <div className="h-[calc(100vh-4rem)] overflow-hidden pb-16 lg:pb-0">
            {children}
          </div>
        </div>
      </main>
      <footer>
        <Bottombar />
      </footer>
    </>
  );
};

export default Layout;
