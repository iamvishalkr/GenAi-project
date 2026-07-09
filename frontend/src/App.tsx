import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundry";
import Home from "./pages/Home";
import Layout from "./Layout";

const App: React.FC = () => {
  return (
    <>
      <ErrorBoundary>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </ErrorBoundary>
    </>
  );
};

export default App;
