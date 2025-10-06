// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import { InputBox } from './components'
// import useCurrencyInfo from './hooks/useCurrencyInfo'

// function App() {
//   const [amount, setAmount] = useState(0)
//   const [from, setFrom] = useState('USD')
//   const [to, setTo] = useState('INR')
//   const [convertedAmount, setConvertedAmount] = useState(0)

//   const currencyInfo = useCurrencyInfo(from)

//   const options = Object.keys(currencyInfo)

//   const swap = () => {
//     setFrom(to)
//     setTo(from) 
//     setConvertedAmount(amount)
//     setAmount(convertedAmount)
//   }

//   const conert = () => {
//     setConvertedAmount((amount * currencyInfo[to]))
//   }
//   return (
//     <>
//       <div
//       className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
//       style = {{backgroundImage: `url('https://store.webkul.com/media/catalog/product/cache/1/image/260x260/9df78eab33525d08d6e5fb8d27136e95/a/d/advanced-live-currency-converter.png')`,

//       }}
//       >
//         <div className='w-full'>
//           <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 
//           backdrop-blur-sm bg-white/30">
//             <form onSubmit={(e) => {
//               e.preventDefault();
//             } }>
//               <div className="w-full mb-1">
//                 <InputBox label="From" 
//                 amount={amount}
//                 currencyOptions={options}
//                 onCurrencyChange={(currency) => setAmount(amount)}
//                 selectedCurrency={from}
//                 onAmountChange={(amount) =>setAmount(amount)} />
//               </div>
//               <div className="relative w-full h-0.5">
//                 <button type="button" className="absolute left-1/2-translate-x-1/2-translate-y-1/2
//                 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5 onClick ={swap}">swap</button>
              
//               </div>
//               <div className="w-full mt-1 mb-4">
//                   <InputBox label="To" 
//                 amount={convertedAmount}
//                 currencyOptions={options}
//                 onCurrencyChange={(currency) => setTo(currency)}
//                 selectedCurrency={from}
//                 amountDisabled />
//                 </div>
//               <button type="submit" className="w-full bg-blue-600 text-white xp-4 py-3 rounded-lg">Convert {from.toUpperCase()} to {to.toUpperCase()} </button>
//             </form>
//           </div>
//       </div>
//       </div>
//     </>
//   )
// }

// export default App



import { useState } from "react";
import "./App.css";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    const tempFrom = from;
    const tempTo = to;
    const tempAmount = amount;
    
    setFrom(tempTo);
    setTo(tempFrom);

    // Recalculate converted amount immediately
    if (currencyInfo[tempTo]) {
      setConvertedAmount((tempAmount * currencyInfo[tempTo]).toFixed(2));
    }
  };

  const convert = () => {
    if (currencyInfo[to]) {
      setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
    }
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrceZYDoepL-kRujnPTMrZcTSlT3TdyssXag&s')",
      }}
    >
      <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          <div className="w-full mb-1">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              selectedCurrency={from}
              onAmountChange={(amt) => setAmount(amt)}
              onCurrencyChange={(curr) => setFrom(curr)}
            />
          </div>

          <div className="flex justify-center my-2">
            <button
              type="button"
              className="border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              onClick={swap}
            >
              Swap
            </button>
          </div>

          <div className="w-full mt-1 mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              selectedCurrency={to}
              amountDisabled
              onCurrencyChange={(curr) => setTo(curr)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
