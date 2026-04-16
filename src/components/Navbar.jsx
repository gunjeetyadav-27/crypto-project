import React from 'react'
import logo from '../assets/logo.png'

const Navbar = ({setsearch}) => {
  return (
   <div className="Nav">
    <div className="left">
      <div className="title">
        <img src={logo} alt="" />
        <h2>Crypto Tracker</h2>
      </div>
      <p>Real-time cryptocurrency prices and market data</p>
    </div>

    <div className="right">
      <input type="text" onChange={(e)=>{setsearch(e.target.value)}}  placeholder="Search cryptocurrencies..."/>
    </div>
   </div>
  )
}

export default Navbar