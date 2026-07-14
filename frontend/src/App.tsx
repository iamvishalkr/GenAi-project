import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./Layout";
import HomePage from "./pages/HomePage";

const App: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/dashboard"
            element={
              <>
                <Layout>
                  <Dashboard />
                </Layout>
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
