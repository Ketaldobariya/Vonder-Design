import React from "react";
import "./header.scss";
import logo from "../../assets/logo/vonder-logo-white.svg";
export default function Header() {
  return (
    <header>
      <div className="header">
        <div className="header-alignment">
          <a href="/" className="logo-alignment">
            <img src={logo} alt="logo" />
          </a>
          <div className="menu">
            <nav>
              <ul>
                <li>
                  <span>
                    <a className="a" href="/location" aria-label="header">
                      Locations
                    </a>
                  </span>
                </li>
                <li>
                  <span>
                    <a  className="a" href="membership" aria-label="">
                      Memberships
                    </a>
                  </span>
                </li>
                <li>
                  <span>
                    <a  className="a" href="/hotel" aria-label="">
                      Hotels
                    </a>
                  </span>
                </li>
                <li className="list">
                  <span>
                    <a  className="a" href="/sustainability" aria-label="">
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
