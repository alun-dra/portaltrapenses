import React from "react";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import "./index.css";

export default function App() {
  return (
    <MainLayout>
      <Home />
    </MainLayout>
  );
}
