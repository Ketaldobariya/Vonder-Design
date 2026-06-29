import React from "react";
import Header1 from "../../component2/header";
import Ourmembership from "./ourmembership";
import PlanPage from "./plan";
import FAQ from "./faq";
import { Outlet } from "react-router";
export default function Membership(){
    return(
        <div>
            <Header1/>
            <Outlet />
            <Ourmembership/>
            <PlanPage/>
            <FAQ/>
        </div>
    );
}