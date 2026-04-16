
import axios from "axios";
const Base_URL="https://api.coingecko.com/api/v3/";
export const fetchCryptos=async()=>{
  const response = await axios.get(`${Base_URL}coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false`) 
   return response.data 
}

export const fetchCryptosdetail=async(id)=>{
const response = await axios.get(
  `${Base_URL}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`);  
 return response.data 
}

export const fetchChartData=async(id)=>{
  const response =await axios.get(
    `${Base_URL}coins/${id}/market_chart?vs_currency=usd&days=7`
  )
  return response.data
}