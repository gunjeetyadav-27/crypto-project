import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { fetchCryptosdetail } from '../api/coinGecko'
import { useState } from 'react'
import { formatPrice } from '../utils/formatter'
import Chart from '../components/Chart'
const CoinDetail = () => {
  const { id } = useParams()
  // console.log(id)
  const [coindata, setcoindata] = useState([])
  const [loading, setloading] = useState(true)



  const fetchCrypto = async () => {
    try {
      const data = await fetchCryptosdetail(id);
      console.log(data)
      setcoindata(data)
    } catch (err) {
      console.error("Error detching:", err)
    } finally {//doesnt matter try runs or catch runs
      setloading(false)
    }
  }




  useEffect(() => {
    fetchCrypto()
  }, [])
  return (<>

    {loading ? (<div className="loading"> <div className="spinner"></div> <p>Loading crypto data...</p> </div>) : (

      <>
        <Navbar></Navbar>

        <div className="crypto-details-container">

          <div className="desc">

            <div className="right">
              <div className="image">
                <img src={coindata.image.large} alt="" />
              </div>
              <div className="right-desc">
                <h3>{coindata.name}</h3>
                <h4>{coindata.symbol}</h4>
              </div>
            </div>
            <div className="left">
              <div className="rank">
                <h3>#{coindata.market_cap_rank}</h3>
              </div>
            </div>

          </div>

          <div className="box">
            <p className='cur-price'>{formatPrice(coindata.market_data.current_price.usd)}</p>
            <div className='chng-percentage'><h3 className={coindata.market_data.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}>{coindata.market_data.price_change_percentage_24h >= 0 ? '↑' : '↓'}{coindata.market_data.price_change_percentage_24h}%</h3></div>
            <div className="price-range">
              <p>High in 24 hr: {formatPrice(coindata.market_data.high_24h.usd)}</p>
              <p>Low in 24 hr: {formatPrice(coindata.market_data.low_24h.usd)}</p>
            </div>




          </div>
          <Chart id={id} />
        </div>




      </>

    )}



  </>)
}

export default CoinDetail