import React from "react";
import "./galleryview.scss"
import viewimg1 from "../../../assets/images/view.galary1.png"
import viewimg2 from "../../../assets/images/view.galary2.png"
import viewimg3 from "../../../assets/images/view.galary3.png"
import viewimg4 from "../../../assets/images/view.galary4.png"
import viewimg5 from "../../../assets/images/view.galary5.png"
import viewimg6 from "../../../assets/images/view.galary6.png"
import viewimg7 from "../../../assets/images/view.galary7.png"
import viewimg8 from "../../../assets/images/view.galary8.png"
export default function Galleryview(){
    return(
        <div className="galleryview">
            <div className="images">
            <div className="galary-flex">
                <div className="galary-view-img">
                    <img src={viewimg1} alt="viewimg1"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg2} alt="viewimg2"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg3} alt="viewimg3"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg4} alt="viewimg4"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg5} alt="viewimg5"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg6} alt="viewimg6"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg7} alt="viewimg7"/>
                </div>
                <div className="galary-view-img">
                    <img src={viewimg8} alt="viewimg8"/>
                </div>
            </div>
            </div>
        </div>
    );

}