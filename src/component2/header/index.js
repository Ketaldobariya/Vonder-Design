import React from "react";
import "./header.scss";
import logo from "../../assets/logo/vonder-logo-black.svg";
export default function Header1() {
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
                    <a href="/location" aria-label="">
                      Locations
                    </a>
                  </span>
                </li>
                <li>
                  <span>
                    <a href="/membership" aria-label="">
                      Memberships
                    </a>
                  </span>
                </li>
                <li>
                  <span>
                    <a href="/hotel" aria-label="">
                      Hotels
                    </a>
                  </span>
                </li>
                <li className="list">
                  <span>
                    <a href="/sustainability" aria-label="">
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
