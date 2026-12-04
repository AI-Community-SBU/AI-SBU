/** Code for the Navbar HTML tag - Creates an instance of a Navigation bar with links to the different pages of the website
 *  Tags for each page such as <Home/> and <Events/> are used here.
 *  @author Pooja Ginjupalli
 */

import { useState } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import Home from "../../pages/Home";
import Events from "../../pages/Events";
// import PhotoGallery from "../../pages/PhotoGallery"; // hidden until reimplemented
import EBoard from "../../pages/EBoard";
import ConnectWithUs from "../../pages/ConnectWithUs";
import Datathon from "../../pages/Datathon";
import "./Navbar.css";

const Navbar = () => {
  const [style, setStyle] = useState("dropdown-close");
  const location = useLocation();
  const isDatathon = location.pathname.includes("/pages/Datathon");
  // GitHub Pages serves the home page as "/AI-SBU/", so ignore a trailing slash when highlighting Home
  const isHome = location.pathname.replace(/\/$/, "") === "/AI-SBU";

  /** When called, the dropdown navigation menu switches its status.
   *  If the menu is visible, it becomes invisible and vice versa
   */
  function changeDropdownStatus() {
    if (style === "dropdown-close") {
      setStyle("dropdown-open");
    } else {
      setStyle("dropdown-close");
    }
  }

  return (
    <>
      {/*Navigation bars are hidden on the standalone Datathon page*/}
      {!isDatathon && (
        <>
          {/*Responsible for the Navbar you see on desktops which disappears on mobile screens*/}
          <nav className="nav">
            <Link className="home-icon-link" to="/AI-SBU">
              <img src={`${import.meta.env.BASE_URL}assets/Logo.png`} className="logo" alt="AI Community logo" />
            </Link>
            <ul className="links">
              <li>
                <NavLink className={"link" + (isHome ? " active" : "")} to="/AI-SBU" end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink className="link" to="/AI-SBU/pages/Events">
                  Events
                </NavLink>
              </li>
              {/* Photo Gallery hidden until it is refined and reimplemented
              <li>
                <NavLink className="link" to="/AI-SBU/pages/PhotoGallery">
                  Photo Gallery
                </NavLink>
              </li>
              */}
              <li>
                <NavLink className="link" to="/AI-SBU/pages/EBoard">
                  E-Board
                </NavLink>
              </li>
              <li>
                <NavLink className="link" to="/AI-SBU/pages/ConnectWithUs">
                  Connect With Us
                </NavLink>
              </li>
              <li>
                <NavLink className="link" to="/AI-SBU/pages/Datathon">
                  Datathon
                </NavLink>
              </li>
            </ul>
            <img className="menu-icon" src={`${import.meta.env.BASE_URL}assets/menuIcon.svg`} alt="Menu" onClick={changeDropdownStatus}/>
          </nav>

          {/*Responsible for the Navbar you see on mobile devices which disappears on desktop screens*/}
          {/*Having the dropdown button shown on mobile devices is done with CSS*/}
          <nav className={style} onClick={() => setStyle("dropdown-close")}>
            <ul className="dropdown-links">
              <li>
                <NavLink to="/AI-SBU" className={"dropdown-link" + (isHome ? " active" : "")} end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/AI-SBU/pages/Events" className="dropdown-link">
                  Events
                </NavLink>
              </li>
              {/* Photo Gallery hidden until it is refined and reimplemented
              <li>
                <NavLink to="/AI-SBU/pages/PhotoGallery" className="dropdown-link">
                  Photo Gallery
                </NavLink>
              </li>
              */}
              <li>
                <NavLink to="/AI-SBU/pages/EBoard" className="dropdown-link">
                  E-Board
                </NavLink>
              </li>
              <li>
                <NavLink to="/AI-SBU/pages/ConnectWithUs" className="dropdown-link">
                  Connect With Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/AI-SBU/pages/Datathon" className="dropdown-link">
                  Datathon
                </NavLink>
              </li>
            </ul>
          </nav>
        </>
      )}

      {/*Creates the links to each page with Home being the default upon entering website
         You must add a link here to add a new page before changing the HTML above.*/}
      <Routes>
        <Route index path="/AI-SBU" element={<Home />} />
        <Route path="/AI-SBU/pages/Events" element={<Events />} />
        {/* Photo Gallery hidden until it is refined and reimplemented
        <Route path="/AI-SBU/pages/PhotoGallery" element={<PhotoGallery />} />
        */}
        <Route path="/AI-SBU/pages/EBoard" element={<EBoard />} />
        <Route path="/AI-SBU/pages/ConnectWithUs" element={<ConnectWithUs />} />
        <Route path="/AI-SBU/pages/Datathon" element={<Datathon />} />
      </Routes>
    </>
  );
};

export default Navbar;
