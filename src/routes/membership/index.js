import React from "react";
import Header1 from "../../component2/header";
import Ourmembership from "./ourmembership";
import PlanPage from "./plan";
import FAQ from "./faq";
export default function Membership(){
    return(
        <div>
            <Header1/>
            <Ourmembership/>
            <PlanPage/>
            <FAQ/>
        </div>
    );
}