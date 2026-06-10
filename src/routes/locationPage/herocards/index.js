import React from "react";
import "./herocards.scss";
import card1 from "../../../assets/images/herocardimg1.png"
import card2 from "../../../assets/images/herocardimg2.png"
import card3 from "../../../assets/images/herocardimg3.png"
import card4 from "../../../assets/images/herocardimg4.png"
import card5 from "../../../assets/images/herocardimg5.png"
import card6 from "../../../assets/images/herocardimg6.png"
import card7 from "../../../assets/images/herocardimg7.png"
import card8 from "../../../assets/images/herocardimg8.png"
import locationsvg from "../../../assets/images/Location svg.svg" 
export default function Herocards(){
    return(
        <div className="herocards">
            <div className="container">
                <div className="card">
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card1} alt="card1"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>97-137 Hackney Rd</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Shoreditch</span></h2>
                                <p>Vonder Shoreditch boasts beautifully designed one-, two- or three-bedroom apartments within a creative and inspiring...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card2} alt="card2"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>1a Olympic Way</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Wembley</span></h2>
                                <p>Urban lifestyle, reinvented: experience Vonder's all-in-one living concept in our brand new flagship in Wembley Park...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card3} alt="card3"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>17 Highgate Hill</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Hill</span></h2>
                                <p>Vonder Hill consists of sleek and stylish apartments complete with spectacular views of the London Skyline. These amazing flats...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card4} alt="card4"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>New Horizons Court, Shield Drive</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Skies</span></h2>
                                <p>Vonder Skies boasts smart and stylish apartments, ranging from studios to one- and two-bedroom flats. Equipped down to the...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card5} alt="card5"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>Great West Plaza, 1-2 Riverbank Way</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Village</span></h2>
                                <p>Vonder Village contains newly furnished spacious apartments across four separate buildings. Canal side views, weekday...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card6} alt="card6"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>1a Olympic Way</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Wimpole Street</span></h2>
                                <p>This incredible all in one living property boasts luxury flats to rent in central London. Each apartment has been specifically...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card7} alt="card7"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>1a Olympic Way</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Kew</span></h2>
                                <p>Vonder Kew consists of comfortable, fully-furnished one-, two- or three-bedroom apartments set across a conversion of two...</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-items">
                        <div className="card-image">
                            <img src={card8} alt="card8"/>
                        </div>
                        <div className="card-details">
                            <div className="location-title">
                                <button>
                                    <img src={locationsvg} alt="locationsvg"/>
                                    <span>1a Olympic Way</span>
                                </button>
                            </div>
                            <div className="location-details">
                                <h2><span>Vonder Zenith</span></h2>
                                <p>Our Vonder Zenith all in one living location boasts modern and spacious studio apartments. The apartments are fully-...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}