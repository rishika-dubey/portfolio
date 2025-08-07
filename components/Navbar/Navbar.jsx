import React, { useState } from 'react'
import { useRef } from 'react';
import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import openMenu from '../../assets/menu_open.svg'
import closeMenu from '../../assets/menu_close.svg'

const Navbar = () => {

  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  const openNavMenu = () => {
    menuRef.current.style.right="0";
  }
  const closeNavMenu = () => {
    menuRef.current.style.right="-350px";
  }

  return (
    <div className='navbar'>
      <div className="logo">Rishika</div>
      <img src={openMenu}  onClick={openNavMenu}  alt="" className='openMenu' />
      <ul ref={menuRef} className="nav-menu">
        <img src={closeMenu} onClick={closeNavMenu} alt="" className='closeMenu' />
        <li><AnchorLink href='#hero'><p>Home</p></AnchorLink></li>
        <li><AnchorLink href='#about'><p>About Me</p></AnchorLink></li>
        <li><AnchorLink href='#work'><p>My Work</p></AnchorLink></li>
        <li><AnchorLink href='#contact'><p>Contact</p></AnchorLink></li>
       
      </ul>
      <div className="nav-connect"><a href="#contact">Connect with me</a></div>
    </div>
  )
}

export default Navbar
