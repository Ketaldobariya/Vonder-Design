import React from "react";
import "./header.scss";
import logo from "../../assets/logo/vonder-logo-white.svg";
export default function Header() {
  return (
    <header>
      <div className="header">
        <div className="header-alignment">
          <div className="logo-alignment">
            <img src={logo} alt="logo" />
          </div>
          <div className="menu">
            <nav>
              <ul>
                <li>
                  <span>
                    <a className="a" href="#" aria-label="">
                      Locations
                    </a>
                  </span>
                </li>
                <li>
                  <span>
                    <a  className="a" href="#" aria-label="">
                      Memberships
                    </a>
                  </span>
                </li>
                <li>
                  <span>
                    <a  className="a" href="#" aria-label="">
                      Hotels
                    </a>
                  </span>
                </li>
                <li className="list">
                  <span>
                    <a  className="a" href="#" aria-label="">
                      Sustainability
                    </a>
                  </span>
                </li>
                
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
