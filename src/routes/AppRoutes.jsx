import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import Dashboard from "../pages/Dashboard";
import CreateTemplate from "../pages/CreateTemplate";
import FillTemplate from "../pages/FillTemplate";
import NotFound from "../pages/NotFound";


function AppRoutes() {
  return (
    <Routes>

      {/* Main Website Layout */}
      <Route element={<MainLayout />}>

        <Route path="/" element={<LandingPage />} />

        <Route 
          path="/login" 
          element={<LoginPage />} 
        />

        <Route 
          path="/dashboard" 
          element={<Dashboard />} 
        />

        <Route 
          path="/create-template" 
          element={<CreateTemplate />} 
        />

        <Route 
          path="/fill-template" 
          element={<FillTemplate />} 
        />

      </Route>


      {/* 404 Page */}
      <Route 
        path="*" 
        element={<NotFound />} 
      />

    </Routes>
  );
}


export default AppRoutes;