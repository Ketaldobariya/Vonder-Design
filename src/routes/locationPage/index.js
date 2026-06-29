import React from "react";
import Header1 from "../../component2/header";
import Herobanner from "./herobanner";
import Herocards from "./herocards";
import Apartments from "./apartments";
import { Outlet } from "react-router";
export default function LocationPage(){
    return(
        <div>
            <Header1/>
            <Outlet />
            <Herobanner/>
            <Herocards/>
            <Apartments/>
        </div>
    );
}