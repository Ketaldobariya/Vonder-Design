import React from "react";
import "./urban.scss";
import left from "../../../assets/images/left.png"
import right from "../../../assets/images/right.png"
import urban1 from "../../../assets/images/urban1.png"
import urban2 from "../../../assets/images/urban2.png"
import urban3 from "../../../assets/images/urban3.png"
export default function Urban(){
    return(
        <div className="urban">
            <div className="container">
                <div className="grid">
                    <div className="leftside">
                        <div className="left-contant">
                            <div className="title">
                                <h1>Taking Urban Living to a Whole New Level</h1>
                            </div>
                                <h2>Prime design</h2>
                                <p>We offer a variety of homes to suit all needs and budgets. Ranging from studios up to three-beds; all our apartments come furnished with a stylish contemporary design and a careful attention to detail.</p>
                        </div>
                        <div className="slide-dot-alignment">
                            <div className="blackdot"></div>
                            <div className="dot-design"></div>
                            <div className="dot-design"></div>
                        </div>
                        <div className="left-right-button">
                            <div className="button-design">
                                <img src={left} alt="left"/>
                            </div>
                            <div className="button-design">
                                <img src={right} alt="right"/>
                            </div>
                        </div>
                    </div>
                    <div className="rightside">
                        <div className="right-contant">
                            <img src={urban1} alt="urban1"/>
                        </div>
                        <div className="bottom-img">
                            <div className="img1">
                                <img src={urban2} alt="urban2"/>
                            </div>
                            <div className="img2">
                                <img src={urban3} alt="urban3"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}