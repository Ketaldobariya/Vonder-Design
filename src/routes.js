import React from "react";
import { Route, Routes } from "react-router";
import HomePage from "./routes/homePage";
import LocationPage from "./routes/locationPage";
import Membership from "./routes/membership";
import Urban from "./routes/homePage/urban";
import PlanPage from "./routes/membership/plan";
import Apartments from "./routes/locationPage/apartments";
import FAQ from "./routes/membership/faq";

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} >
      <Route  path="hero" element={<PlanPage/>} />
      <Route  path="urban" element={<Urban/>} />
      </Route>
      <Route path="/location" element={<LocationPage />}>
       <Route  path="hero" element={<Apartments/>} >
        <Route  path="faq" element={<FAQ/>} />
       </Route>
       </Route>
      <Route path="/membership" element={<Membership />} />
      <Route path="/hotel" element={<LocationPage />} />
      <Route path="/sustainability" element={<Membership />} />
    </Routes>
  );
}
