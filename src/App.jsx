import React from 'react'
import { Route , Routes} from 'react-router-dom'
import  Home  from './pages/Home'
import  CoinDetail  from './pages/CoinDetail'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
    <Routes>
    <Route path='/' element={<Home />} /> ,
    <Route path='/coin/:id' element={<CoinDetail />} />
    </Routes>
    </>
  )
}

export default App