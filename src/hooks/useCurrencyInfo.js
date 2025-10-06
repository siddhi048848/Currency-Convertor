import {useEffect, useState } from "react";

// function useCurrencyInfo(currency){
//     const [data, setData] = useState({})
//     useEffect (() => {
//         fetch(fetch(`https://open.er-api.com/v6/latest/${currency}`))
//         .then(res => res.json())
//         .then((res) => setData(res[currency]))
//         console.log(data)
//     }, [currency])
//     console.log(data)
//     return data
// } 
// export default useCurrencyInfo;


function useCurrencyInfo(currency) {
  const ratesTable = {
    USD: { USD: 1, INR: 83.12, EUR: 0.94, GBP: 0.82 },
    INR: { USD: 0.012, INR: 1, EUR: 0.011, GBP: 0.0099 },
    EUR: { USD: 1.06, INR: 88.4, EUR: 1, GBP: 0.87 },
    GBP: { USD: 1.22, INR: 101.5, EUR: 1.15, GBP: 1 },
  };

  return ratesTable[currency] || ratesTable["USD"]; // ✅ fallback if currency not found
}
export default useCurrencyInfo;