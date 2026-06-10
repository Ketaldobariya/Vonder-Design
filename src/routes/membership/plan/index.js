import React from "react";
import "./plan.scss";
import logo from "../../../assets/logo/vonder.png";
import sofo from "../../../assets/images/sofo.png"
import bill from "../../../assets/images/bils.svg"
import modem from "../../../assets/images/Modem.svg"
import user from "../../../assets/images/user-icon.svg"
import ranking from "../../../assets/images/ranking..svg"
import error from "../../../assets/images/note_ errror.svg"
import brush from "../../../assets/images/brush.svg"
import medal from "../../../assets/images/medal_star.svg"
import messages from "../../../assets/images/messages.svg"
import wrong from "../../../assets/images/close-icon.svg"
import right from "../../../assets/images/true.svg"
import yellowstar from "../../../assets/images/star-icon-yello.svg"
export default function PlanPage(){
    return(
        <section className="plan">
        <div className="plan-container">
            <div className="plan-main-grid">
                <div className="plan-main-grid-items">
                    <div className="vonder-alignment">
                        <img src={logo} alt="logo"/>
                    </div>
                    <div className="plan-list-alignment">
                        <div className="text-alignment">
                            <div>
                                <img src={sofo} alt="sofo"/>
                            </div>
                            <div>
                                <span>Fully furnished apartments</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={bill} alt="bill"/>
                            </div>
                            <div>
                                <span>All-inclusive Bills</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={modem} alt="modem"/>
                            </div>
                            <div>
                                <span>High-speed Internet</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={user} alt="user"/>
                            </div>
                            <div>
                                <span>Dedicated community managers</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={ranking} alt="ranking"/>
                            </div>
                            <div>
                                <span>On-site Amenities</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={error} alt="error"/>
                            </div>
                            <div>
                                <span>Events</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={messages} alt="messages"/>
                            </div>
                            <div>
                                <span>Vonder App & Digital support</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={brush} alt="brush"/>
                            </div>
                            <div>
                                <span>Paid Cleaning service</span>
                            </div>
                        </div>
                        <div className="text-alignment">
                            <div>
                                <img src={medal} alt="medal"/>
                            </div>
                            <div>
                                <span>Exclusive lifestyle perks</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="plan-main-grid-items">
                    <div className="child-grid">
                        <div className="child-grid-items">
                            <div className="card-title-alignment">
                                <div className="card-title">
                                    <h1>Vonder Essentials</h1>
                                </div>
                            </div>
                            <div className="true-false-alignment">
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={yellowstar} alt="yellowstar"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={yellowstar} alt="yellowstar"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                            </div>
                        </div>
                        <div className="child-grid-items">
                            <div className="card-title-alignment">
                                <div className="card-title">
                                    <h1>Vonder Plus</h1>
                                </div>
                            </div>
                            <div className="true-false-alignment">
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={yellowstar} alt="yellowstar"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={yellowstar} alt="yellowstar"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                            </div>
                        </div>
                        <div className="child-grid-items pink">
                            <div className="card-title-alignment">
                                <div className="card-title">
                                    <h1>Vonder Essentials</h1>
                                </div>
                            </div>
                            <div className="true-false-alignment">
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={wrong} alt="wrong"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={yellowstar} alt="yellowstar"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={yellowstar} alt="yellowstar"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                                <div className="icon-alignment">
                                    <img src={right} alt="right"/>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
        </section>
    );
}