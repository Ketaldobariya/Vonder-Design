import React from "react";
import "./herobanner.scss";
import down from "../../../assets/images/down-icon.svg";
export default function Herobaanner() {
  return (
    <div className="herobanner">
      <div className="herobanner-title">
        <div className="hero-text">
          <div className="hero-text-box">
            <h1>Modern Living, Reinvented.</h1>
            <p>
              Discover our beautifully designed homes and vibrant communities
              around the world.
            </p>
            <div className="search-grid">
              <div className="grid-item">
                <div className="form-control">
                  <label>City</label>
                  <div className="input-relative">
                    <select>
                      <option selected>Add city</option>
                      <option>London</option>
                      <option>Berlin</option>
                      <option>Warsaw</option>
                      <option>Dubai</option>
                      <option>Munich</option>
                      <option>Dublin</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="grid-item">
                <div className="form-control">
                  <label>Apartment Type</label>
                  <div className="input-relative">
                    <input type="text" placeholder="Add Type" />
                    <div className="downarro">
                      <img src={down} alt="down" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-item">
                <div className="form-control">
                  <label>Date</label>
                  <div className="input-relative">
                    <input type="text" placeholder="Add dates"/>
                    <div className="downarro">
                      <img src={down} alt="down" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="four-item">
                  <p>Find your home</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
