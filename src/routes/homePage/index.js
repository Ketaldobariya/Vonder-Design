import React from "react";
import Header from "../../components/header";
import Herobaanner from "./herobanner";
import Urban from "./urban";
import Galleryview from "./galleryview";
export default function HomePage(){
    return(
        <div>
            <Header/>
            <Herobaanner/>
            <Urban/>
            {/* <Galleryview/> */}
        </div>
    );
}