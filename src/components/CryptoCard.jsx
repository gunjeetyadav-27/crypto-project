import React from 'react'
import { formatPrice, formatMarketCap} from '../utils/formatter'
import { Link } from 'react-router-dom'

const CryptoCard = ({crypto, viewmode}) => {
  console.log(crypto)
  return (
<div className={`card ${viewmode}`} >
    <Link to={`/coin/${crypto.id}` } style={{textDecoration:"none"}}>
    

      <div className="upper">
         <div className="image">
        <img src={crypto.image} alt="" />
      </div>

      <div className="description">
        <h3>{crypto.name}</h3>
        <h4>{crypto.symbol}</h4>
        <div className="rank"><h3>#{crypto.market_cap_rank}</h3></div>
      </div>
      </div>

      <div className="middle">
        <p className='cur-price'>{formatPrice(crypto.current_price)}</p>
        <div className='chng-percentage'><h3 className={crypto.price_change_percentage_24h>=0?'positive':'negative'}>{crypto.price_change_percentage_24h>=0?'↑':'↓'}{crypto.price_change_percentage_24h}%</h3></div>
      </div>
      
      <div className="bottom">
        <div className="left">
          <h3>MARKET CAP</h3>
          <p>{formatMarketCap(crypto.market_cap)}</p>
        </div>
        <div className="right">
          <h3>VOLUME</h3>
          <p>{formatMarketCap(crypto.total_volume)}</p>
        </div>
      </div>
  
    </Link>
      </div>
  )
}

export default CryptoCard