import React from 'react'
import { FaApple } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
export default function NovBar() {
  return <>
    <div className="navbar">
        <div >
            <FaApple size={30} color="white"/>
        </div>
        <div className="nav-items">
        <a href='#'>Mac</a>
         <a href='#'>ipad</a>
          <a href='#'>iphone</a>
           <a href='#'>Watch</a>
            <a href='#'>Tv</a>
             <a href='#'>Music</a>
              <a href='#'>Support</a>
    </div>
  <div>
    <FaSearch size={30} color="white"/>
  </div>
  <div>
    <FaShoppingBag size={30} color="white"/>
  </div>
  </div>
  </>
  
}
