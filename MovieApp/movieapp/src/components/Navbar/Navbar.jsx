import React , { useEffect, useRef, useState } from "react";
import "./Navbar.css"
import logo from "../../assets/netflix_logo.jpg";
import search_icon from "../../assets/search.icon.png";
import bell_icon from "../../assets/bell_icon.jpg";
import profile_icon from "../../assets/profile.icon.png";
import dropdown_icon from "../../assets/dropdown.icon.jpg";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const navRef = useRef();
  useEffect(()=>{
    window.addEventListener('scroll',() =>{
      if (window.scrollY >= 80){
        navRef.current.classList.add('nav-dark')
      }else{
        navRef.current.classList.remove('nav-dark')
      } 
    });
  },[]);

  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <img src= {logo} alt="" />
        <ul>
          <li>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & popular</li>
          <li>My List</li>
          <li>Browse by language</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="" className=" search-icon"/>
        <img src={bell_icon} alt="" className="bell-icon"/>
        <img src={profile_icon} alt="" className="profile"/>
        <div className="navbar-dropdown" onClick={() => setShowMenu(!showMenu)}>
           <img src={dropdown_icon} alt="Dropdown" className="icon" />
            {showMenu && (
              <div className="signout-menu">
                  <p>SignOut</p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
export default Navbar;
