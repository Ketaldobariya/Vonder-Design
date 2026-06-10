import React from "react";
import "./apartments.scss";
import leftarrow from "../../../assets/images/left.png";
import rightarrow from "../../../assets/images/right-arrow.svg";
import featuredimage from "../../../assets/images/featured-image1.png";
import sqar from "../../../assets/images/sqft-icon.e6ea6ecf.svg";
import badroom from "../../../assets/images/room-bed.svg";
import bath from "../../../assets/images/bath-icon.011be42a.svg";
export default function Apartments() {
  return (
    <div className="apartments">
      <div className="container">
        <div className="title-icon-alignment">
          <div>
            <h1>Featured apartments</h1>
            <p>Explore more location in London</p>
          </div>
          <div>
            <div className="slider-menu">
              <div className="menu-design">
                <img src={leftarrow} alt="leftarrow" />
              </div>
              <div className="menu-design">
                <img src={rightarrow} alt="rightarrow" />
              </div>
            </div>
          </div>
        </div>
        <div className="card-grid">
          <div className="card-grid-items">
            <div className="cus-card-image">
              <img src={featuredimage} alt="featuredimage" />
              <div className="upper-text-style">
                <div className="card-button-style">
                  <button>Essential</button>
                </div>
              </div>
            </div>
            <div className="cus-card-details">
              <div className="card-details-text-alignment">
                <div>
                  <h3>3 Bedroom</h3>
                  <p>Vonder wembley</p>
                </div>
                <div>
                  <h4>€ 2222</h4>
                  <span>p/month</span>
                </div>
              </div>
              <div className="room-info-alignment">
                <div className="sqflex">
                  <img src={sqar} alt="sqar" />
                  <span>449.94 sq ft</span>
                </div>
                <div className="bad">
                  <img src={badroom} alt="badroom" />
                  <span>3</span>
                </div>
                <div className="bath">
                  <img src={bath} alt="bath" />
                  <span>2</span>
                </div>
              </div>
            </div>
          </div>
          <div className="card-grid-items">
            <div className="cus-card-image">
              <img src={featuredimage} alt="featuredimage" />
              <div className="upper-text-style">
                <div className="card-button-style">
                  <button>Essential</button>
                </div>
              </div>
            </div>
            <div className="cus-card-details">
              <div className="card-details-text-alignment">
                <div>
                  <h3>3 Bedroom</h3>
                  <p>Vonder wembley</p>
                </div>
                <div>
                  <h4>€ 2222</h4>
                  <span>p/month</span>
                </div>
              </div>
              <div className="room-info-alignment">
                <div className="sqflex">
                  <img src={sqar} alt="sqar" />
                  <span>449.94 sq ft</span>
                </div>
                <div className="bad">
                  <img src={badroom} alt="badroom" />
                  <span>3</span>
                </div>
                <div className="bath">
                  <img src={bath} alt="bath" />
                  <span>2</span>
                </div>
              </div>
            </div>
          </div>
          <div className="card-grid-items">
            <div className="cus-card-image">
              <img src={featuredimage} alt="featuredimage" />
              <div className="upper-text-style">
                <div className="card-button-style">
                  <button>Essential</button>
                </div>
              </div>
            </div>
            <div className="cus-card-details">
              <div className="card-details-text-alignment">
                <div>
                  <h3>3 Bedroom</h3>
                  <p>Vonder wembley</p>
                </div>
                <div>
                  <h4>€ 2222</h4>
                  <span>p/month</span>
                </div>
              </div>
              <div className="room-info-alignment">
                <div className="sqflex">
                  <img src={sqar} alt="sqar" />
                  <span>449.94 sq ft</span>
                </div>
                <div className="bad">
                  <img src={badroom} alt="badroom" />
                  <span>3</span>
                </div>
                <div className="bath">
                  <img src={bath} alt="bath" />
                  <span>2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5903.301323159345!2d72.87726578502571!3d21.23791262514982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f4c17e64be3%3A0x1e62e702d9ef2a16!2sRejoice%20Talent%20Academy!5e0!3m2!1sen!2sin!4v1777289495684!5m2!1sen!2sin"
          width="100%"
          height="450"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
