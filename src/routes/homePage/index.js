import React from "react";
import Header from "../../components/header";
import Herobaanner from "./herobanner";
import Urban from "./urban";
import Galleryview from "./galleryview";
import { Outlet } from "react-router";
export default function HomePage(){
    return(
        <div>
            <Header/>
            <Outlet />
            <Herobaanner/>
            <Urban/>
            <Galleryview/>
        </div>
    );
}