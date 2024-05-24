import React,{useState} from 'react';
import './navbar.css';
import {RiMenu3Line, RiCloseLine} from 'react-icons/ri';
import logo from '../../assets/logo.svg';
const Menu = () =>(
<>
          <p><a href='#Home'>Home</a></p>
          <p><a href='#WhatGPT3'>What is Gpt</a></p>
          <p><a href='#features'>Open ai</a></p>
          <p><a href='#possibillity'>Case Studies</a></p>
          <p><a href='#blog'>Libriry</a></p>
</>
)
const Navbar = () => {
  const [toggleMenu,setToggleMenu] = useState(false);
  return (
    <div className='navbar'>
      <div className='navbar-links'>
        <div className='navabr-links_logo'>
          <img src={logo} alt='logo'/>
        </div>
        <div className='navbar-links_container'>
          <Menu />
        </div>
      </div>
        <div className='navbar-sign'>
          <p>Sign in</p>
          <button type='button'>Sign up</button>
        </div>
      </div>
    
  )
}

export default Navbar
