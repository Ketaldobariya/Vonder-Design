import React from "react";
import "./herobanner.scss"
import greyright from "../../../assets/images/grey-right-arro.svg"
import herobanner from "../../../assets/images/city-banner.png"
import down from "../../../assets/images/location-down.svg"
export default function Herobanner(){
    return(
        <div className="Herobanner">
            <div className="homebtn">
                <div className="homebtn-container">
                    <div className="breadcrumbs">
                        <span>
                            <a href="#" aria-label="Home">Home</a>
                        </span>
                        <span className="icon-center-align">
                            <img src={greyright} alt="greyright"/>
                        </span>
                        <span className="active">London</span>
                    </div>
                </div>
            </div>
            <div className="location-banner-image">
                <img src={herobanner} alt="herobanner"/>
            </div>
            <section>
                <div className="container">
                    <div className="location-search-box">
                        <div className="location-search-grid">
                            <div className="location-search-grid-items">
                                <label>City*</label>
                                <div className="location-relative">
                                    <input type="text" placeholder="London"/>
                                    <div className="icon-alignment">
                                        <img src={down} alt="down"/>
                                    </div>
                                </div>
                            </div>
                            <div className="location-search-grid-items">
                                <label>Complex</label>
                                <div className="location-relative">
                                    <input type="text" placeholder="Select"/>
                                    <div className="icon-alignment">
                                        <img src={down} alt="down"/>
                                    </div>
                                </div>
                            </div>
                            <div className="location-search-grid-items">
                                <label>Apartment Type</label>
                                <div className="location-relative">
                                    <input type="text" placeholder="Add Type"/>
                                    <div className="icon-alignment">
                                        <img src={down} alt="down"/>
                                    </div>
                                </div>
                            </div>
                            <div className="location-search-grid-items">
                                <label>Date</label>
                                <div className="location-relative">
                                    <input type="text" placeholder="Add dates"/>
                                    <div className="icon-alignment">
                                        <img src={down} alt="down"/>
                                    </div>
                                </div>
                            </div>
                            <div className="last-box-grid-items">
                                <button>Find your home</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="page-title-button-alignment">
                        <div className="page-title">
                            <h1>Co-living London</h1>
                            <p>Viewing 8 complexes in <span>London</span></p>
                        </div>
                        <div className="button-group">
                            <button className="off-button">Map</button>
                            <button className="live-button">List</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}