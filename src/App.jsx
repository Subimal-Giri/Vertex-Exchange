import { useState } from 'react'
import { InputBox } from "./components"
import useCurrencyInfo from "./hooks/useCurrencyInfo"

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo)

      // Swap the currency amount & From, To
  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div
      className="relative w-full min-h-screen flex flex-wrap justify-center items-center bg-cover bg-center bg-no-repeat px-4 py-10"
      style={{ backgroundImage: `url('https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#060a14]/90 via-[#0b1220]/88 to-[#060a14]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,161,90,0.10),transparent_60%)]" />

      <div className="relative w-full">
        <div className="w-full max-w-md mx-auto">

          <div className="text-center mb-6">
            <span className="font-mono-tag text-[11px] tracking-[0.3em] uppercase text-[#c9a15a]/80">
              Live Exchange Rates
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#f2ede2] mt-2">
              Vertex Exchange
            </h1>
            <div className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-transparent via-[#c9a15a] to-transparent" />
          </div>

          <div className="w-full rounded-2xl p-6 sm:p-7 backdrop-blur-xl bg-white/[0.06] border border-white/[0.12] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]">
            <form onSubmit={(e) => {
              e.preventDefault();
              convert()
            }}
            >
              <div className="w-full mb-2">
                <InputBox
                  label="From"
                  amount={amount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => setFrom(currency)}
                  selectCurrency={from}
                  onAmountChange={(amount) => setAmount(amount)}
                />
              </div>

              <div className="relative w-full h-0 flex justify-center">
                <button type="button"
                  className="group absolute -top-4 z-10 flex items-center justify-center w-11 h-11 rounded-full border border-[#c9a15a]/60 bg-[#0b1220] text-[#e4c98a] cursor-pointer shadow-[0_6px_18px_-4px_rgba(0,0,0,0.7)] ve-focus transition-transform duration-300 hover:border-[#c9a15a] hover:scale-105 active:scale-95"
                  onClick={swap}
                  aria-label="Swap currencies"
                >
                  <i class="fa-solid fa-rotate transition-transform duration-500 group-hover:rotate-180"></i>
                </button>
              </div>

              <div className="w-full mt-5 mb-5">
                <InputBox
                  label="To"
                  amount={convertedAmount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => setTo(currency)}
                  selectCurrency={to}
                  amountDisable
                />
              </div>

              <button type="submit"
                className="w-full bg-gradient-to-r from-[#123a3a] to-[#0b1220] text-[#e4c98a] font-medium tracking-wide px-4 py-3.5 rounded-xl border border-[#c9a15a]/40 shadow-[0_10px_25px_-8px_rgba(0,0,0,0.7)] ve-focus transition-all duration-300 hover:border-[#c9a15a] hover:shadow-[0_10px_28px_-6px_rgba(201,161,90,0.35)]"
              >
                Convert {from.toUpperCase()} to {to.toUpperCase()}
              </button>
            </form>
          </div>

          <p className="text-center text-[11px] text-[#cdd6e3]/50 mt-5 font-mono-tag tracking-wide">
            Rates update automatically as currencies change
          </p>
        </div>
      </div>
    </div>   
  )
}

export default App
