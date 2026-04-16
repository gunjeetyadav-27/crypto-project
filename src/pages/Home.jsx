import React, { useEffect, useState } from 'react'
import { fetchCryptos } from '../api/coinGecko'
import CryptoCard from '../components/CryptoCard'
import Navbar from '../components/Navbar'

const Home = () => {
  const [cryptoList, setcryptoList] = useState([])
  const [loading, setloading] = useState(true)
  const [viewMode, setviewMode] = useState('list')
  const [filteredList, setfilteredList] = useState([])
  const [sortBy, setsortBy] = useState('market_cap_rank')
  const [search, setsearch] = useState('')
  const fetchCryptosData = async () => {
    try {
      const data = await fetchCryptos();
      console.log(data)
      setcryptoList(data)
    } catch (err) {
      console.error("Error detching:", err)
    } finally {//doesnt matter try runs or catch runs
      setloading(false)
    }
  }


  const filterAndSort = () => {
    let filtered = [...cryptoList]

      if (search !== "") {
    filtered = filtered.filter((coin) => {
      return (
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
      );
    });
  }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);

        case "current_price":
          return a.current_price - b.current_price;

        case "price_desc":
          return b.current_price - a.current_price;

        case "change":
          return b.price_change_percentage_24h - a.price_change_percentage_24h;

        case "market_cap":
          return b.market_cap - a.market_cap;

          default:
          return a.market_cap_rank - b.market_cap_rank;
      }
    
    })
      setfilteredList(filtered);

  }
    useEffect(()=>{
filterAndSort()
  },[cryptoList,sortBy,search])
  useEffect(() => {
    fetchCryptosData()
  }, [])

  return (
    <div className="app">

      {loading ? (<div className="loading"> <div className="spinner"></div> <p>Loading crypto data...</p> </div>) : (
        <>
          <Navbar  setsearch={setsearch}></Navbar>
          <div className={`crypto-container ${viewMode}`}>
            <div className="controls">
              <div className="filter">
                <label htmlFor="">Sort by :    </label>
                <select value={sortBy} onChange={(e)=>{setsortBy(e.target.value)}} onChangename="" id="select">
                  <option className='option' value="market_cap_rank">  Rank</option>
                  <option className='option' value="current_price">Price(Low to High)</option>
                  <option className='option' value="name">Name</option>
                  <option className='option' value="price_desc">Price(High to Low)</option>
                  <option className='option' value="change">24h Change</option>
                  <option className='option' value="market_cap">Market Cap</option>

                </select>
              </div>
              <div className="view-ctrl">
                <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => {
                  setviewMode('grid')
                }}>Grid</button>
                <button className={viewMode === 'list' ? 'active' : ''} onClick={() => {
                  setviewMode('list')
                }}>List</button>
              </div>
            </div>



            {filteredList.map((val, key) => {
              return <CryptoCard key={key} crypto={val} viewmode={viewMode} />

            })}
          </div>
        </>
      )

      }
    </div>
  )
}

export default Home